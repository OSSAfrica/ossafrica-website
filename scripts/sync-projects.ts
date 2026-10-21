import { execFileSync } from "node:child_process";
import { appendFile, readFile, rename, rm, writeFile } from "node:fs/promises";
import { assertProjects, assertSnapshot } from "../src/lib/project-snapshot.ts";
import type { ExternalProjectFile } from "../src/lib/projects.ts";
import { refreshProjects } from "../src/lib/refresh-projects.ts";

const snapshotPath = new URL(
	"../src/data/projects-snapshot.json",
	import.meta.url,
);
const baseline: unknown = JSON.parse(await readFile(snapshotPath, "utf8"));
assertSnapshot(baseline);
const external: ExternalProjectFile = JSON.parse(
	await readFile(
		new URL("../src/data/external-projects.json", import.meta.url),
		"utf8",
	),
);

try {
	const requiredIds: string[] = [];
	if (process.env.PROJECTS_BASELINE_URL) {
		const response = await fetch(process.env.PROJECTS_BASELINE_URL, {
			signal: AbortSignal.timeout(15000),
			cache: "no-store",
		});
		if (!response.ok)
			throw new Error(`Previous deployment returned ${response.status}`);
		const previous: unknown = await response.json();
		assertProjects(previous);
		requiredIds.push(...previous.data.map((p) => p.id));
	}
	const { snapshot, requestCount, added } = await refreshProjects({
		baseline,
		external,
		requiredIds,
		sourceCommit: execFileSync("git", ["rev-parse", "HEAD"], {
			encoding: "utf8",
		}).trim(),
		token: process.env.GITHUB_TOKEN,
	});
	const report = `## Projects refresh\n\n- Refreshed: ${snapshot.meta.generatedAt}\n- Revision: ${snapshot.meta.revision}\n- Projects: ${snapshot.data.length}\n- GitHub requests: ${requestCount}\n- Added: ${added.join(", ") || "none"}\n- Missing: none\n`;
	if (process.env.GITHUB_STEP_SUMMARY)
		await appendFile(process.env.GITHUB_STEP_SUMMARY, report);
	const temporaryPath = new URL(`${snapshotPath.href}.tmp-${process.pid}`);
	try {
		await writeFile(temporaryPath, `${JSON.stringify(snapshot, null, "\t")}\n`);
		await rename(temporaryPath, snapshotPath);
	} finally {
		await rm(temporaryPath, { force: true });
	}
	console.log(report);
} catch (error) {
	const message = error instanceof Error ? error.message : String(error);
	console.error(
		`Projects refresh failed; last good snapshot retained.\n${message}`,
	);
	if (process.env.GITHUB_STEP_SUMMARY)
		await appendFile(
			process.env.GITHUB_STEP_SUMMARY,
			`## Projects refresh FAILED\n\n${message}\n`,
		);
	process.exitCode = 1;
}
