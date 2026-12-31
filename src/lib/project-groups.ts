import {
	FEATURED_PROJECTS,
	type FeaturedProject,
} from "@/data/featured-projects";
import type { ProjectResource } from "@/lib/projects";

export interface ProjectGroup {
	project: ProjectResource;
	/** Our own name and summary, for the main projects. */
	featured?: FeaturedProject;
	/** Its docs, examples and installers. */
	related: { id: string; label: string }[];
}

/**
 * Sorts projects for the Projects page: ours, with the main ones first and
 * their docs and examples inside them, and those that live elsewhere.
 */
export function groupProjects(projects: ProjectResource[]): {
	ours: ProjectGroup[];
	external: ProjectResource[];
} {
	const byId = new Map(projects.map((project) => [project.id, project]));
	const ours: ProjectGroup[] = [];
	const shown = new Set<string>();

	for (const featured of FEATURED_PROJECTS) {
		const project = byId.get(featured.id);
		if (!project) continue;
		const related = (featured.related ?? []).filter(({ id }) => byId.has(id));
		ours.push({ project, featured, related });
		for (const id of [featured.id, ...related.map((r) => r.id)]) shown.add(id);
	}
	for (const project of projects) {
		if (shown.has(project.id) || project.attributes.is_external) continue;
		ours.push({ project, related: [] });
	}
	return {
		ours,
		external: projects.filter((p) => p.attributes.is_external),
	};
}
