import { describe, expect, it } from "vitest";
import type { ProjectResource } from "@/lib/projects";
import { groupProjects } from "./project-groups";

const project = (id: string, is_external = false) =>
	({ id, attributes: { is_external } }) as unknown as ProjectResource;

describe("projects page groups", () => {
	const { ours, external } = groupProjects([
		project("OSSAfrica/bvault-js"),
		project("OSSAfrica/bvault-js-docs"),
		project("OSSAfrica/new-project"),
		project("OSSAfrica/skillguard"),
		project("Elsewhere/tool", true),
	]);

	it("puts main projects first, then any others of ours", () => {
		expect(ours.map((group) => group.project.id)).toEqual([
			"OSSAfrica/skillguard",
			"OSSAfrica/bvault-js",
			"OSSAfrica/new-project",
		]);
	});

	it("keeps docs inside their project, and only lists ones that exist", () => {
		expect(ours[1].related.map((r) => r.label)).toEqual(["Docs"]);
		expect(ours[0].related).toEqual([]);
	});

	it("lists external projects separately", () => {
		expect(external.map((p) => p.id)).toEqual(["Elsewhere/tool"]);
	});

	it("never loses a project whose main one is missing", () => {
		const groups = groupProjects([project("OSSAfrica/bvault-js-docs")]);
		expect(groups.ours).toHaveLength(1);
	});
});
