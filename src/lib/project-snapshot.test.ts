import { describe, expect, it } from "vitest";
import external from "../data/external-projects.json";
import snapshotFile from "../data/projects-snapshot.json";
import {
	assertRequiredProjects,
	assertSnapshot,
	type ProjectSnapshot,
	projectRevision,
} from "./project-snapshot";

assertSnapshot(snapshotFile);
const snapshot: ProjectSnapshot = snapshotFile;

describe("project snapshot publication guards", () => {
	it("ships a complete validated backup including every curated external project", () => {
		assertSnapshot(snapshot);
		assertRequiredProjects(
			snapshot.data,
			external.projects.map((p) => p.full_name),
		);
	});
	it.each([
		["empty data", { ...snapshot, data: [] }],
		[
			"duplicate project",
			{ ...snapshot, data: [snapshot.data[0], snapshot.data[0]] },
		],
		[
			"wrong count",
			{ ...snapshot, meta: { ...snapshot.meta, projectCount: 1000 } },
		],
		[
			"invalid timestamp",
			{ ...snapshot, meta: { ...snapshot.meta, generatedAt: "yesterday" } },
		],
		[
			"wrong revision",
			{ ...snapshot, meta: { ...snapshot.meta, revision: "wrong" } },
		],
		[
			"malformed attributes",
			{ ...snapshot, data: [{ ...snapshot.data[0], attributes: {} }] },
		],
	])("rejects %s", (_label, value) => {
		expect(() => assertSnapshot(value)).toThrow();
	});
	it("detects a disappeared project even when totals stay the same", () => {
		const replaced = snapshot.data.map((p, i) =>
			i === 0 ? { ...p, id: "OSSAfrica/replacement" } : p,
		);
		expect(() =>
			assertRequiredProjects(
				replaced,
				snapshot.data.map((p) => p.id),
			),
		).toThrow("Projects disappeared");
	});
	it("detects content changes without a matching revision", () => {
		const changed = structuredClone(snapshot);
		changed.data[0].attributes.title = "Changed title";
		expect(projectRevision(changed.data)).not.toBe(snapshot.meta.revision);
		expect(() => assertSnapshot(changed)).toThrow();
	});
});
