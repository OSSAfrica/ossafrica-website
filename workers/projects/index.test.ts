import {
	afterAll,
	afterEach,
	beforeAll,
	beforeEach,
	describe,
	expect,
	it,
	vi,
} from "vitest";
import { getPlatformProxy, type PlatformProxy } from "wrangler";
import snapshot from "../../src/data/projects-snapshot.json";
import * as githubApp from "../../src/lib/github-app";
import { assertSnapshot } from "../../src/lib/project-snapshot";
import { placeholderRepo } from "../../src/lib/projects";
import worker, {
	ATTEMPT_KEY,
	RESULT_KEY,
	runRefresh,
	SNAPSHOT_KEY,
} from "./index";

let platform: PlatformProxy<ProjectsWorkerEnv>;
let env: ProjectsWorkerEnv;
const request = (path: string) => new Request(`https://projects.test${path}`);

beforeAll(async () => {
	platform = await getPlatformProxy<ProjectsWorkerEnv>({
		configPath: "workers/projects/wrangler.jsonc",
		persist: false,
	});
	env = {
		...platform.env,
		WORKER_VERSION: {
			id: "test-version",
			tag: "test-commit",
			timestamp: "2026-10-21T00:00:00Z",
		},
		REFRESH_SECRET: "operator-test-secret",
		GITHUB_APP_ID: "test-app",
		GITHUB_APP_INSTALLATION_ID: "123",
		GITHUB_APP_PRIVATE_KEY: "unused-test-key",
	};
}, 30_000);
afterAll(async () => {
	await platform?.dispose();
});
beforeEach(async () => {
	vi.spyOn(githubApp, "createInstallationToken").mockResolvedValue({
		token: "installation-test-token",
		expiresAt: new Date(Date.now() + 3_600_000).toISOString(),
	});
	for (const key of [SNAPSHOT_KEY, ATTEMPT_KEY, RESULT_KEY])
		await env.PROJECTS_KV.delete(key);
	vi.spyOn(console, "log").mockImplementation(() => {});
	vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});

function githubMock({
	missing = false,
	added = false,
	privateExternal = false,
} = {}) {
	const repos = snapshot.data.map((p) => ({
		...placeholderRepo({ full_name: p.id }),
		private: privateExternal && p.attributes.is_external,
		description: p.attributes.description,
	}));
	if (added)
		repos.push({
			...placeholderRepo({ full_name: "OSSAfrica/new-project" }),
			private: false,
			description: "A new public project",
		});
	return vi.fn(async (input: string) => {
		const url = new URL(input);
		if (url.pathname.startsWith("/orgs/")) {
			const org = repos.filter((p) => p.full_name.startsWith("OSSAfrica/"));
			return Response.json(missing ? org.slice(1) : org);
		}
		if (url.pathname.endsWith("/languages"))
			return Response.json({ TypeScript: 100 });
		if (url.pathname.endsWith("/contributors")) return Response.json([]);
		if (url.pathname.endsWith("/readme"))
			return new Response("# Project documentation");
		return Response.json(
			repos.find((p) => `/repos/${p.full_name}` === url.pathname),
		);
	});
}

describe("scheduled project data Worker", () => {
	it("queues operator refreshes without doing GitHub work in the HTTP request", async () => {
		const send = vi.fn().mockResolvedValue(undefined);
		const fetch = vi.fn();
		vi.stubGlobal("fetch", fetch);
		const response = await worker.fetch(
			new Request("https://projects.test/refresh", {
				method: "POST",
				headers: { Authorization: `Bearer ${env.REFRESH_SECRET}` },
			}),
			{
				...env,
				REFRESH_QUEUE: {
					metrics: async () => ({ backlogCount: 0, backlogBytes: 0 }),
					send,
					sendBatch: async () => ({
						metadata: { metrics: { backlogCount: 0, backlogBytes: 0 } },
					}),
				},
			},
		);
		expect(response.status).toBe(202);
		expect(send).toHaveBeenCalledOnce();
		expect(fetch).not.toHaveBeenCalled();
	});
	it("acknowledges complete queue refreshes and retries failures while retaining projects", async () => {
		const ack = vi.fn();
		const retry = vi.fn();
		const batch = {
			queue: "ossafrica-project-refresh",
			metadata: { metrics: { backlogCount: 0, backlogBytes: 0 } },
			messages: [
				{
					id: "test-message",
					timestamp: new Date(),
					body: {},
					attempts: 1,
					ack,
					retry,
				},
			],
			ackAll: vi.fn(),
			retryAll: vi.fn(),
		};
		vi.stubGlobal("fetch", githubMock());
		await worker.queue(batch, env);
		expect(ack).toHaveBeenCalledOnce();
		expect(retry).not.toHaveBeenCalled();
		const saved = await env.PROJECTS_KV.get(SNAPSHOT_KEY);
		vi.stubGlobal(
			"fetch",
			vi.fn().mockResolvedValue(new Response("Unauthorized", { status: 401 })),
		);
		await worker.queue(batch, env);
		expect(retry).toHaveBeenCalledWith({ delaySeconds: 300 });
		expect(await env.PROJECTS_KV.get(SNAPSHOT_KEY)).toEqual(saved);
	});
	it("serves bundled projects when KV has not been initialized", async () => {
		const response = await worker.fetch(request("/api/projects.json"), env);
		expect(response.status).toBe(200);
		expect(response.headers.get("X-Projects-Source")).toBe("bundled");
		expect((await readSnapshot(response)).data).toHaveLength(
			snapshot.data.length,
		);
		expect(
			(await worker.fetch(request("/projects-health.json"), env)).status,
		).toBe(503);
	});
	it("publishes complete new projects without building the website", async () => {
		vi.stubGlobal("fetch", githubMock({ added: true }));
		const result = await runRefresh(env);
		expect(result.status).toBe("ok");
		expect(result.added).toEqual(["OSSAfrica/new-project"]);
		const response = await worker.fetch(request("/api/projects.json"), env);
		expect(response.headers.get("X-Projects-Source")).toBe("kv");
		expect((await readSnapshot(response)).data).toHaveLength(
			snapshot.data.length + 1,
		);
		const health = await worker.fetch(request("/projects-health.json"), env);
		expect(health.status).toBe(200);
		expect((await readHealth(health)).lastResult).toMatchObject({
			status: "ok",
		});
	});
	it("retains the saved list and reports the cause when GitHub rejects authentication", async () => {
		await env.PROJECTS_KV.put(SNAPSHOT_KEY, JSON.stringify(snapshot));
		vi.stubGlobal(
			"fetch",
			vi.fn().mockResolvedValue(new Response("Unauthorized", { status: 401 })),
		);
		const result = await runRefresh(env);
		expect(result.status).toBe("error");
		expect(result.error).toContain("GitHub 401");
		expect(await env.PROJECTS_KV.get(SNAPSHOT_KEY, "json")).toEqual(snapshot);
		expect((await worker.fetch(request("/api/projects"), env)).status).toBe(
			200,
		);
		const health = await worker.fetch(request("/projects-health.json"), env);
		expect(health.status).toBe(503);
		expect((await readHealth(health)).refresh).toBe("error");
	});
	it("blocks a disappearing project instead of publishing a smaller list", async () => {
		await env.PROJECTS_KV.put(SNAPSHOT_KEY, JSON.stringify(snapshot));
		vi.stubGlobal("fetch", githubMock({ missing: true }));
		const result = await runRefresh(env);
		expect(result.status).toBe("error");
		expect(result.error).toContain("Projects disappeared");
		expect(await env.PROJECTS_KV.get(SNAPSHOT_KEY, "json")).toEqual(snapshot);
	});
	it("never publishes a private external repository", async () => {
		vi.stubGlobal("fetch", githubMock({ privateExternal: true }));
		const result = await runRefresh(env);
		expect(result.error).toContain("Refusing to publish a private repository");
		expect(await env.PROJECTS_KV.get(SNAPSHOT_KEY)).toBeNull();
	});
	it("serves the bundle if the KV service fails", async () => {
		const broken = new Proxy(env.PROJECTS_KV, {
			get(target, name) {
				if (name === "get")
					return async () => {
						throw new Error("KV unavailable");
					};
				return Reflect.get(target, name);
			},
		});
		const response = await worker.fetch(request("/api/projects.json"), {
			...env,
			PROJECTS_KV: broken,
		});
		expect(response.status).toBe(200);
		expect((await readSnapshot(response)).data).toHaveLength(
			snapshot.data.length,
		);
	});
	it("does not let visitors trigger GitHub refreshes", async () => {
		const fetch = vi.fn();
		vi.stubGlobal("fetch", fetch);
		const response = await worker.fetch(
			new Request("https://projects.test/refresh", { method: "POST" }),
			env,
		);
		expect(response.status).toBe(401);
		expect(fetch).not.toHaveBeenCalled();
	});
	it("detects stale snapshots and interrupted refreshes", async () => {
		await env.PROJECTS_KV.put(
			SNAPSHOT_KEY,
			JSON.stringify({
				...snapshot,
				meta: {
					...snapshot.meta,
					generatedAt: new Date(Date.now() - 49 * 3_600_000).toISOString(),
				},
			}),
		);
		await env.PROJECTS_KV.put(
			ATTEMPT_KEY,
			JSON.stringify({
				startedAt: new Date(Date.now() - 16 * 60_000).toISOString(),
			}),
		);
		const response = await worker.fetch(request("/projects-health.json"), env);
		expect(response.status).toBe(503);
		const body = await readHealth(response);
		expect(body.stale).toBe(true);
		expect(body.refresh).toBe("interrupted");
	});
});

async function readSnapshot(response: Response) {
	const value: unknown = await response.json();
	assertSnapshot(value);
	return value;
}
async function readHealth(response: Response) {
	return (await response.json()) as Record<string, unknown>;
}
