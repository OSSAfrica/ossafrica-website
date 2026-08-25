import { describe, expect, it } from "vitest";
import externalProjectsFile from "@/data/external-projects.json";
import type { GithubRepo } from "@/lib/projects";
import {
	buildProjects,
	contentHash,
	type ExternalProjectFile,
	repoToProject,
} from "@/lib/projects";

const SCHEMA_STATUS_VALUES = [
	"active",
	"seeking_contributors",
	"completed",
	"archived",
];

function makeRepo(fullName: string): GithubRepo {
	return {
		name: fullName.split("/").pop() ?? fullName,
		full_name: fullName,
		html_url: `https://github.com/${fullName}`,
		description: "test description",
		owner: { avatar_url: "https://example.com/avatar.png" },
		homepage: null,
		stargazers_count: 1,
		forks_count: 2,
		open_issues_count: 3,
		license: { spdx_id: "MIT" },
		topics: ["test"],
		archived: false,
		language: "TypeScript",
		pushed_at: null,
		default_branch: "main",
		created_at: "2024-01-01T00:00:00Z",
		updated_at: "2024-01-02T00:00:00Z",
	};
}

function makeEnricher(
	externalRepos: string[],
): Parameters<typeof buildProjects>[2] {
	return {
		getExternalRepo: async (fullName: string) =>
			externalRepos.includes(fullName)
				? makeRepo(fullName)
				: Promise.reject(new Error("not found")),
		getLanguages: async () => ({}),
		getContributorsCount: async () => 0,
		getContributors: async () => [],
		getReadme: async () => null,
	};
}

describe("repoToProject", () => {
	it("marks org repos as internal by default", () => {
		const project = repoToProject(makeRepo("OSSAfrica/foo"), {});
		expect(project.attributes.is_external).toBe(false);
	});

	it("marks repos as external when requested", () => {
		const project = repoToProject(
			makeRepo("facebook/react"),
			{},
			0,
			null,
			[],
			true,
		);
		expect(project.attributes.is_external).toBe(true);
	});
});

describe("buildProjects", () => {
	it("flags org projects as internal", async () => {
		const projects = await buildProjects(
			[makeRepo("OSSAfrica/foo"), makeRepo("OSSAfrica/bar")],
			{ projects: [] } as ExternalProjectFile,
			makeEnricher([]),
		);
		expect(projects.map((p) => p.attributes.is_external)).toEqual([
			false,
			false,
		]);
	});

	it("flags fetched external projects as external", async () => {
		const projects = await buildProjects(
			[makeRepo("OSSAfrica/foo")],
			{
				projects: [{ full_name: "facebook/react" }],
			} as ExternalProjectFile,
			makeEnricher(["facebook/react"]),
		);
		expect(projects.map((p) => p.id)).toEqual([
			"OSSAfrica/foo",
			"facebook/react",
		]);
		expect(projects.map((p) => p.attributes.is_external)).toEqual([
			false,
			true,
		]);
	});

	it("flags unfetchable external projects (placeholder) as external", async () => {
		const projects = await buildProjects(
			[],
			{
				projects: [{ full_name: "gone/repo", description: "kept" }],
			} as ExternalProjectFile,
			makeEnricher([]),
		);
		expect(projects).toHaveLength(1);
		expect(projects[0].attributes.is_external).toBe(true);
		expect(projects[0].attributes.description).toBe("kept");
	});
});

describe("contentHash", () => {
	it("is deterministic and hex-encoded", () => {
		expect(contentHash("abc")).toBe(contentHash("abc"));
		expect(contentHash("abc")).toMatch(/^[0-9a-f]{8}$/);
	});

	it("changes when content changes", () => {
		expect(contentHash('{"projects":[]}')).not.toBe(
			contentHash('{"projects":[{"full_name":"a/b"}]}'),
		);
	});
});

describe("external-projects.json schema conformance", () => {
	const file = externalProjectsFile as unknown as Record<string, unknown>;
	const entries = file.projects as Record<string, unknown>[];

	it("has a projects array", () => {
		expect(Array.isArray(file.projects)).toBe(true);
	});

	it("entries conform to external-projects.schema.json", () => {
		for (const entry of entries) {
			expect(
				entry.full_name,
				`full_name is required on ${JSON.stringify(entry)}`,
			).toEqual(expect.stringMatching(/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/));

			for (const key of Object.keys(entry)) {
				expect(
					[
						"full_name",
						"status",
						"description",
						"long_description",
						"tags",
						"homepage",
						"logo",
					],
					`unknown key "${key}" on ${entry.full_name}`,
				).toContain(key);
			}

			if ("status" in entry) {
				expect(SCHEMA_STATUS_VALUES).toContain(entry.status);
			}
			for (const strKey of ["description", "long_description", "homepage"]) {
				if (strKey in entry) {
					expect(typeof entry[strKey]).toBe("string");
				}
			}
			if ("tags" in entry) {
				expect(Array.isArray(entry.tags)).toBe(true);
				for (const tag of entry.tags as unknown[]) {
					expect(typeof tag).toBe("string");
				}
			}
			if ("logo" in entry && entry.logo !== null) {
				expect(typeof entry.logo).toBe("string");
			}
		}
	});
});
