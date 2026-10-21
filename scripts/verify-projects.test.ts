import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { describe, expect, it } from "vitest";

const exec = promisify(execFile);

async function verify({
	stale = false,
	mismatchedHealth = false,
	mismatchedAlias = false,
	missingWorker = false,
} = {}) {
	const mock = `
		import { readFile } from 'node:fs/promises';
		const snapshot = JSON.parse(await readFile('src/data/projects-snapshot.json', 'utf8'));
		snapshot.meta.generatedAt = new Date(Date.now() - ${stale ? 25 * 3_600_000 : 0}).toISOString();
		globalThis.fetch = async (url) => Response.json(${mismatchedAlias} && String(url).includes('/api/projects?')
			? { ...snapshot, meta: { ...snapshot.meta, generatedAt: new Date(Date.parse(snapshot.meta.generatedAt) - 3600000).toISOString() } }
			: String(url).includes('/projects-health.json')
			? { ...snapshot.meta, status: ${missingWorker ? "undefined" : "'ok'"}, source: 'kv', workerVersion: 'test-version', projectIds: snapshot.data.map(p => p.id), revision: ${mismatchedHealth ? "'mismatch'" : "snapshot.meta.revision"} }
			: snapshot);
		globalThis.setTimeout = (fn) => { queueMicrotask(fn); return 0; };
	`;
	return exec(
		process.execPath,
		[
			"--experimental-strip-types",
			"--import",
			`data:text/javascript,${encodeURIComponent(mock)}`,
			"scripts/verify-projects.ts",
		],
		{
			env: {
				...process.env,
				PROJECTS_MAX_AGE_HOURS: "24",
				PROJECTS_EXPECT_REVISION: "",
				PROJECTS_EXPECT_SNAPSHOT: "",
			},
		},
	).then(
		(result) => ({ ...result, code: 0 }),
		(error: { code: number; stdout: string; stderr: string }) => error,
	);
}

describe("project availability monitor", () => {
	it("detects requests bypassing the refresh Worker even if the static snapshot is fresh", async () => {
		const result = await verify({ missingWorker: true });
		expect(result.code).toBe(1);
		expect(result.stderr).toContain("Worker route is missing");
	});
	it("detects an older alias even when project content and revision match", async () => {
		const result = await verify({ mismatchedAlias: true });
		expect(result.code).toBe(1);
		expect(result.stderr).toContain("Project endpoint metadata differ");
	});
	it("accepts fresh and consistent project and health endpoints", async () => {
		const result = await verify();
		expect(result.code).toBe(0);
		expect(result.stdout).toContain('"status":"ok"');
	});
	it("fails when updates have stopped for more than 24 hours", async () => {
		const result = await verify({ stale: true });
		expect(result.code).toBe(1);
		expect(result.stderr).toContain("invalid snapshot age 25.0 hours");
	});
	it("fails when health metadata and the actual project list disagree", async () => {
		const result = await verify({ mismatchedHealth: true });
		expect(result.code).toBe(1);
		expect(result.stderr).toContain(
			"Health endpoint and project list disagree",
		);
	});
});
