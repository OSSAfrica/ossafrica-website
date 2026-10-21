import external from "../../src/data/external-projects.json";
import bundledFile from "../../src/data/projects-snapshot.json";
import { createInstallationToken } from "../../src/lib/github-app";
import {
	assertRequiredProjects,
	assertSnapshot,
	type ProjectSnapshot,
} from "../../src/lib/project-snapshot";
import { refreshProjects } from "../../src/lib/refresh-projects";

assertSnapshot(bundledFile);
const bundled: ProjectSnapshot = bundledFile;
export const SNAPSHOT_KEY = "projects:snapshot:v1";
export const ATTEMPT_KEY = "projects:attempt:v1";
export const RESULT_KEY = "projects:result:v1";
const MAX_AGE_MS = 48 * 60 * 60 * 1000;

interface RefreshResult {
	status: "ok" | "error";
	startedAt: string;
	completedAt: string;
	error?: string;
	revision?: string;
	projectCount?: number;
	requestCount?: number;
	added?: string[];
	credentialExpiresAt?: string;
}

async function savedSnapshot(
	env: ProjectsWorkerEnv,
): Promise<ProjectSnapshot | null> {
	const saved: unknown = await env.PROJECTS_KV.get(SNAPSHOT_KEY, "json");
	if (saved === null) return null;
	assertSnapshot(saved);
	assertRequiredProjects(
		saved.data,
		bundled.data.map((p) => p.id),
	);
	return saved;
}

export async function runRefresh(
	env: ProjectsWorkerEnv,
): Promise<RefreshResult> {
	const startedAt = new Date().toISOString();
	console.log(
		JSON.stringify({
			event: "projects.refresh.started",
			startedAt,
			workerVersion: env.WORKER_VERSION.id,
		}),
	);
	try {
		await env.PROJECTS_KV.put(ATTEMPT_KEY, JSON.stringify({ startedAt }));
		const baseline = (await savedSnapshot(env)) ?? bundled;
		const credentials = await createInstallationToken({
			appId: env.GITHUB_APP_ID,
			installationId: env.GITHUB_APP_INSTALLATION_ID,
			privateKey: env.GITHUB_APP_PRIVATE_KEY,
		});
		const { snapshot, requestCount, added } = await refreshProjects({
			baseline,
			external,
			sourceCommit: env.WORKER_VERSION.tag || env.WORKER_VERSION.id,
			token: credentials.token,
		});
		// Neither snapshot nor refresh records expire. Replacing one valid JSON
		// value publishes the new list; failed refreshes cannot erase the old one.
		await env.PROJECTS_KV.put(SNAPSHOT_KEY, JSON.stringify(snapshot));
		const result: RefreshResult = {
			status: "ok",
			startedAt,
			completedAt: new Date().toISOString(),
			revision: snapshot.meta.revision,
			projectCount: snapshot.data.length,
			requestCount,
			added,
			credentialExpiresAt: credentials.expiresAt,
		};
		await env.PROJECTS_KV.put(RESULT_KEY, JSON.stringify(result));
		console.log(
			JSON.stringify({ event: "projects.refresh.completed", ...result }),
		);
		return result;
	} catch (error) {
		const result: RefreshResult = {
			status: "error",
			startedAt,
			completedAt: new Date().toISOString(),
			error: (error instanceof Error ? error.message : String(error)).slice(
				0,
				2000,
			),
		};
		console.error(
			JSON.stringify({ event: "projects.refresh.failed", ...result }),
		);
		try {
			await env.PROJECTS_KV.put(RESULT_KEY, JSON.stringify(result));
		} catch {
			console.error(
				JSON.stringify({ event: "projects.refresh.status_write_failed" }),
			);
		}
		return result;
	}
}

function json(
	body: unknown,
	status = 200,
	headers: Record<string, string> = {},
): Response {
	return Response.json(body, {
		status,
		headers: { "Cache-Control": "no-store", ...headers },
	});
}

async function authorized(
	request: Request,
	env: ProjectsWorkerEnv,
): Promise<boolean> {
	if (!env.REFRESH_SECRET) return false;
	const candidate = new TextEncoder().encode(
		request.headers.get("Authorization")?.replace(/^Bearer /, "") ?? "",
	);
	const expected = new TextEncoder().encode(env.REFRESH_SECRET);
	if (candidate.byteLength !== expected.byteLength) return false;
	const key = await crypto.subtle.importKey(
		"raw",
		expected,
		{ name: "HMAC", hash: "SHA-256" },
		false,
		["sign", "verify"],
	);
	const signature = await crypto.subtle.sign("HMAC", key, expected);
	return crypto.subtle.verify("HMAC", key, signature, candidate);
}

export default {
	async scheduled(_controller, env) {
		await enqueueRefresh(env);
	},
	async queue(batch, env) {
		for (const message of batch.messages) {
			const result = await runRefresh(env);
			if (result.status === "ok") message.ack();
			else message.retry({ delaySeconds: 300 });
		}
	},
	async fetch(request: Request, env) {
		const path = new URL(request.url).pathname;
		// Operator-only bootstrap/retry; a public page visit never fetches GitHub.
		if (path === "/refresh" && request.method === "POST") {
			if (!(await authorized(request, env)))
				return json({ error: "Unauthorized" }, 401);
			const previous = await env.PROJECTS_KV.get<{ startedAt: string }>(
				ATTEMPT_KEY,
				"json",
			);
			if (previous && Date.now() - Date.parse(previous.startedAt) < 60_000)
				return json({ error: "Refresh already started recently" }, 429);
			await enqueueRefresh(env);
			return json({ status: "queued" }, 202);
		}
		if (!["GET", "HEAD"].includes(request.method))
			return json({ error: "Method not allowed" }, 405, { Allow: "GET, HEAD" });
		if (
			![
				"/api/projects",
				"/api/projects.json",
				"/projects-health.json",
			].includes(path)
		)
			return json({ error: "Not found" }, 404);
		let snapshot = bundled;
		let source = "bundled";
		try {
			const saved = await savedSnapshot(env);
			if (saved) {
				snapshot = saved;
				source = "kv";
			}
		} catch (error) {
			console.error(
				JSON.stringify({
					event: "projects.read.failed",
					error: error instanceof Error ? error.message : String(error),
				}),
			);
		}
		if (path === "/projects-health.json") {
			let result: RefreshResult | null = null;
			let attempt: { startedAt: string } | null = null;
			try {
				[result, attempt] = await Promise.all([
					env.PROJECTS_KV.get<RefreshResult>(RESULT_KEY, "json"),
					env.PROJECTS_KV.get<{ startedAt: string }>(ATTEMPT_KEY, "json"),
				]);
			} catch {
				source = "bundled";
			}
			const stale =
				Date.now() - Date.parse(snapshot.meta.generatedAt) > MAX_AGE_MS;
			const pending =
				!!attempt && (!result || attempt.startedAt > result.startedAt);
			const interrupted =
				attempt !== null &&
				pending &&
				Date.now() - Date.parse(attempt.startedAt) > 15 * 60_000;
			const healthy =
				source === "kv" && !stale && !interrupted && result?.status === "ok";
			return json(
				{
					status: healthy ? "ok" : "degraded",
					source,
					stale,
					...snapshot.meta,
					projectIds: snapshot.data.map((p) => p.id),
					lastAttemptAt: attempt?.startedAt ?? null,
					refresh: interrupted
						? "interrupted"
						: pending
							? "running"
							: (result?.status ?? "not_started"),
					lastResult: result,
					workerVersion: env.WORKER_VERSION.id,
				},
				healthy ? 200 : 503,
			);
		}
		const response = json(snapshot, 200, {
			"Cache-Control": "public, max-age=60",
			"X-Projects-Source": source,
			"X-Projects-Revision": snapshot.meta.revision,
		});
		return request.method === "HEAD" ? new Response(null, response) : response;
	},
} satisfies ExportedHandler<ProjectsWorkerEnv>;

async function enqueueRefresh(env: ProjectsWorkerEnv): Promise<void> {
	const startedAt = new Date().toISOString();
	await env.PROJECTS_KV.put(ATTEMPT_KEY, JSON.stringify({ startedAt }));
	await env.REFRESH_QUEUE.send({ queuedAt: startedAt });
	console.log(JSON.stringify({ event: "projects.refresh.queued", startedAt }));
}
