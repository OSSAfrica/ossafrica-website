import { mkdir, readFile, writeFile } from "node:fs/promises";
import { assertSnapshot } from "../src/lib/project-snapshot.ts";

const snapshot: unknown = JSON.parse(
	await readFile(
		new URL("../src/data/projects-snapshot.json", import.meta.url),
		"utf8",
	),
);
assertSnapshot(snapshot);
await mkdir(new URL("../public/api/", import.meta.url), { recursive: true });
await writeFile(
	new URL("../public/api/projects.json", import.meta.url),
	JSON.stringify(snapshot),
);
await writeFile(
	new URL("../public/projects-health.json", import.meta.url),
	JSON.stringify({
		status: "degraded",
		source: "bundled",
		...snapshot.meta,
		projectIds: snapshot.data.map((p) => p.id),
	}),
);
console.log(
	`Prepared ${snapshot.meta.projectCount} projects (${snapshot.meta.revision}, refreshed ${snapshot.meta.generatedAt})`,
);
