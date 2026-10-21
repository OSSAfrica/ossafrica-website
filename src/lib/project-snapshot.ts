import {
	contentHash,
	type ProjectResource,
	type ProjectsResponse,
} from "./projects.ts";

export interface ProjectSnapshot extends ProjectsResponse {
	meta: {
		schemaVersion: 1;
		generatedAt: string;
		revision: string;
		sourceCommit: string;
		projectCount: number;
	};
}

function record(value: unknown): value is Record<string, unknown> {
	return typeof value === "object" && value !== null;
}

function strings(value: unknown): value is string[] {
	return (
		Array.isArray(value) && value.every((entry) => typeof entry === "string")
	);
}

export function isProject(value: unknown): value is ProjectResource {
	if (
		!record(value) ||
		typeof value.id !== "string" ||
		!/^[\w.-]+\/[\w.-]+$/.test(value.id) ||
		value.type !== "project" ||
		!record(value.attributes)
	)
		return false;
	const a = value.attributes;
	return (
		[
			"title",
			"description",
			"long_description",
			"github_url",
			"github_avatar_url",
			"license",
			"homepage_url",
			"default_branch",
			"created_at",
			"updated_at",
		].every((key) => typeof a[key] === "string") &&
		[
			"github_stars",
			"github_forks",
			"open_issues_count",
			"contributors_count",
		].every(
			(key) =>
				typeof a[key] === "number" && Number.isFinite(a[key]) && a[key] >= 0,
		) &&
		["active", "seeking_contributors", "completed", "archived"].includes(
			String(a.status),
		) &&
		typeof a.is_external === "boolean" &&
		(a.logo === null || typeof a.logo === "string") &&
		(a.last_pushed_at === null || typeof a.last_pushed_at === "string") &&
		(a.readme === null || typeof a.readme === "string") &&
		strings(a.tags) &&
		Array.isArray(a.contributors) &&
		a.contributors.every(
			(c) =>
				record(c) &&
				["login", "avatar_url", "html_url"].every(
					(key) => typeof c[key] === "string",
				) &&
				typeof c.contributions === "number" &&
				Number.isFinite(c.contributions),
		) &&
		Array.isArray(a.language_breakdown) &&
		a.language_breakdown.every(
			(l) =>
				record(l) &&
				typeof l.name === "string" &&
				typeof l.bytes === "number" &&
				Number.isFinite(l.bytes) &&
				typeof l.percentage === "number" &&
				Number.isFinite(l.percentage),
		)
	);
}

export function assertProjects(
	value: unknown,
): asserts value is ProjectsResponse {
	if (
		!record(value) ||
		!Array.isArray(value.data) ||
		value.data.length === 0 ||
		!value.data.every(isProject)
	) {
		throw new Error("Projects payload is empty or malformed");
	}
	const ids = value.data.map((project) => project.id.toLowerCase());
	if (new Set(ids).size !== ids.length)
		throw new Error("Duplicate project IDs");
}

export function projectRevision(data: ProjectResource[]): string {
	return contentHash(JSON.stringify(data));
}

export function assertSnapshot(
	value: unknown,
): asserts value is ProjectSnapshot {
	assertProjects(value);
	if (!("meta" in value) || !record(value.meta))
		throw new Error("Missing snapshot metadata");
	const meta = value.meta;
	if (
		meta.schemaVersion !== 1 ||
		typeof meta.generatedAt !== "string" ||
		!Number.isFinite(Date.parse(meta.generatedAt)) ||
		typeof meta.sourceCommit !== "string" ||
		meta.projectCount !== value.data.length ||
		meta.revision !== projectRevision(value.data)
	) {
		throw new Error(
			"Snapshot metadata or revision does not match project data",
		);
	}
}

export function assertRequiredProjects(
	data: ProjectResource[],
	requiredIds: string[],
): void {
	const ids = new Set(data.map((p) => p.id.toLowerCase()));
	const missing = requiredIds.filter((id) => !ids.has(id.toLowerCase()));
	if (missing.length)
		throw new Error(`Projects disappeared: ${missing.join(", ")}`);
}
