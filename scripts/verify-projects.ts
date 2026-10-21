import { readFile } from "node:fs/promises";
import {
	assertRequiredProjects,
	assertSnapshot,
	type ProjectSnapshot,
} from "../src/lib/project-snapshot.ts";

const baseUrl = process.env.PROJECTS_SITE_URL ?? "https://ossafrica.org";
const maxAgeHours = Number(process.env.PROJECTS_MAX_AGE_HOURS ?? "48");
if (!Number.isFinite(maxAgeHours) || maxAgeHours <= 0)
	throw new Error("Invalid PROJECTS_MAX_AGE_HOURS");
const expectedValue: unknown = JSON.parse(
	await readFile(
		process.env.PROJECTS_EXPECT_SNAPSHOT ||
			new URL("../src/data/projects-snapshot.json", import.meta.url),
		"utf8",
	),
);
assertSnapshot(expectedValue);
const expected: ProjectSnapshot = expectedValue;

async function check(): Promise<void> {
	let deployed: ProjectSnapshot | undefined;
	for (const path of ["/api/projects.json", "/api/projects"]) {
		const response = await fetch(
			new URL(`${path}?check=${Date.now()}`, baseUrl),
			{ signal: AbortSignal.timeout(10_000), cache: "no-store" },
		);
		if (!response.ok)
			throw new Error(
				`${path}: HTTP ${response.status}, ray=${response.headers.get("cf-ray") ?? "unknown"}`,
			);
		if (!response.headers.get("content-type")?.includes("application/json"))
			throw new Error(
				`${path}: expected JSON, received ${response.headers.get("content-type")}`,
			);
		const payload: unknown = await response.json();
		assertSnapshot(payload);
		assertRequiredProjects(
			payload.data,
			expected.data.map((p) => p.id),
		);
		const ageHours =
			(Date.now() - Date.parse(payload.meta.generatedAt)) / 3_600_000;
		if (ageHours > maxAgeHours || ageHours < -0.1)
			throw new Error(
				`${path}: invalid snapshot age ${ageHours.toFixed(1)} hours`,
			);
		if (
			process.env.PROJECTS_EXPECT_REVISION &&
			payload.meta.revision !== process.env.PROJECTS_EXPECT_REVISION
		)
			throw new Error(
				`${path}: deployed revision ${payload.meta.revision} differs from build ${process.env.PROJECTS_EXPECT_REVISION}`,
			);
		if (
			process.env.PROJECTS_EXPECT_SNAPSHOT &&
			JSON.stringify(payload.meta) !== JSON.stringify(expected.meta)
		)
			throw new Error(
				`${path}: deployed snapshot metadata differs from the build`,
			);
		if (
			deployed &&
			JSON.stringify(payload.meta) !== JSON.stringify(deployed.meta)
		)
			throw new Error("Project endpoint metadata differ");
		deployed = payload;
	}
	const healthResponse = await fetch(
		new URL(`/projects-health.json?check=${Date.now()}`, baseUrl),
		{ signal: AbortSignal.timeout(10_000), cache: "no-store" },
	);
	if (!healthResponse.ok)
		throw new Error(`Health endpoint: HTTP ${healthResponse.status}`);
	const health = (await healthResponse.json()) as Record<string, unknown>;
	if (
		health.status !== "ok" ||
		health.source !== "kv" ||
		typeof health.workerVersion !== "string"
	)
		throw new Error(
			"Project refresh service is degraded or its Worker route is missing",
		);
	if (
		!deployed ||
		health.schemaVersion !== deployed.meta.schemaVersion ||
		health.sourceCommit !== deployed.meta.sourceCommit ||
		health.revision !== deployed.meta.revision ||
		health.generatedAt !== deployed.meta.generatedAt ||
		health.projectCount !== deployed.data.length ||
		JSON.stringify(health.projectIds) !==
			JSON.stringify(deployed.data.map((p) => p.id))
	)
		throw new Error("Health endpoint and project list disagree");
	console.log(
		JSON.stringify({ status: "ok", site: baseUrl, ...deployed.meta }),
	);
}

for (let attempt = 0; ; attempt++) {
	try {
		await check();
		break;
	} catch (error) {
		console.error(error instanceof Error ? error.message : String(error));
		if (attempt === 2) {
			process.exitCode = 1;
			break;
		}
		await new Promise((resolve) => setTimeout(resolve, 5000));
	}
}
