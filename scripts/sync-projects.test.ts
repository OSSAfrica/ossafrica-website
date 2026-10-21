import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import { promisify } from "node:util";
import { describe, expect, it } from "vitest";

const exec = promisify(execFile);

describe("failed GitHub refresh", () => {
	it("reports a rejected token without changing the last good snapshot or exposing the token", async () => {
		const path = new URL("../src/data/projects-snapshot.json", import.meta.url);
		const before = await readFile(path, "utf8");
		const mock =
			"globalThis.fetch = async () => new Response('Unauthorized', {status: 401});";
		const result = await exec(
			process.execPath,
			[
				"--experimental-strip-types",
				"--import",
				`data:text/javascript,${encodeURIComponent(mock)}`,
				"scripts/sync-projects.ts",
			],
			{
				env: {
					...process.env,
					GITHUB_TOKEN: "sentinel-token-must-not-appear",
					GITHUB_STEP_SUMMARY: "",
					PROJECTS_BASELINE_URL: "",
				},
			},
		).then(
			() => {
				throw new Error("Expected the refresh to fail");
			},
			(error: { code: number; stdout: string; stderr: string }) => error,
		);
		expect(result.code).toBe(1);
		expect(result.stderr).toContain("GitHub 401");
		expect(result.stderr).toContain("last good snapshot retained");
		expect(result.stderr + result.stdout).not.toContain("sentinel-token");
		expect(await readFile(path, "utf8")).toBe(before);
	});
});
