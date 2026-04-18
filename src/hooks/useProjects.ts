import { useQuery } from "@tanstack/react-query";
import { fetchJson } from "@/lib/api";

export interface LanguageBreakdown {
	name: string;
	bytes: number;
	percentage: number;
}

export interface ProjectAttributes {
	title: string;
	description: string;
	long_description: string;
	status: "active" | "seeking_contributors" | "completed" | "archived";
	logo: string | null;
	github_url: string;
	github_avatar_url: string;
	github_stars: number;
	github_forks: number;
	open_issues_count: number;
	license: string;
	homepage_url: string;
	last_pushed_at: string | null;
	tags: string[];
	contributors_count: number;
	language_breakdown: LanguageBreakdown[];
	created_at: string;
	updated_at: string;
}

export interface ProjectResource {
	id: string;
	type: string;
	attributes: ProjectAttributes;
}

interface ProjectsResponse {
	data: ProjectResource[];
	meta: {
		pagination: {
			page: number;
			pages: number;
			count: number;
		};
	};
}

interface ProjectResponse {
	data: ProjectResource;
}

const FIVE_MINUTES = 5 * 60 * 1000;

export function useProjects() {
	return useQuery({
		queryKey: ["projects"],
		queryFn: () => fetchJson<ProjectsResponse>("/projects/?page[size]=100"),
		staleTime: FIVE_MINUTES,
	});
}

export function useProject(id: string) {
	return useQuery({
		queryKey: ["projects", id],
		queryFn: () => fetchJson<ProjectResponse>(`/projects/${id}/`),
		staleTime: FIVE_MINUTES,
		enabled: !!id,
	});
}
