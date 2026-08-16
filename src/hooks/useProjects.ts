import { useQuery } from "@tanstack/react-query";
import externalProjectsFile from "@/data/external-projects.json";
import {
	fetchContributors,
	fetchContributorsCount,
	fetchExternalRepo,
	fetchOrgRepos,
	fetchReadme,
	fetchRepoLanguages,
} from "@/lib/github";
import {
	buildProjects,
	type ExternalProjectFile,
	type ProjectsResponse,
} from "@/lib/projects";

export type {
	LanguageBreakdown,
	ProjectAttributes,
	ProjectResource,
	ProjectStatus,
} from "@/lib/projects";

const FIVE_MINUTES = 5 * 60 * 1000;

async function fetchFromApi(): Promise<ProjectsResponse> {
	const response = await fetch("/api/projects", {
		headers: { Accept: "application/json" },
	});
	if (!response.ok) {
		throw new Error(`Projects API error: ${response.status}`);
	}
	const contentType = response.headers.get("content-type") ?? "";
	if (!contentType.includes("application/json")) {
		throw new Error("Projects API did not return JSON");
	}
	return response.json();
}

async function buildFromGithub(): Promise<ProjectsResponse> {
	const [orgRepos, externalFile] = await Promise.all([
		fetchOrgRepos(),
		Promise.resolve(externalProjectsFile as ExternalProjectFile),
	]);
	const data = await buildProjects(orgRepos, externalFile, {
		getExternalRepo: fetchExternalRepo,
		getLanguages: fetchRepoLanguages,
		getContributorsCount: fetchContributorsCount,
		getContributors: fetchContributors,
		getReadme: fetchReadme,
	});
	return { data };
}

async function fetchProjects(): Promise<ProjectsResponse> {
	try {
		return await fetchFromApi();
	} catch {
		// No Pages Function in local dev — assemble directly from GitHub.
		return buildFromGithub();
	}
}

export function useProjects() {
	return useQuery({
		queryKey: ["projects"],
		queryFn: fetchProjects,
		staleTime: FIVE_MINUTES,
	});
}

export function useProject(id: string) {
	return useQuery({
		queryKey: ["projects"],
		queryFn: fetchProjects,
		staleTime: FIVE_MINUTES,
		enabled: !!id,
		select: (data) => {
			const project = data.data.find((p) => p.id === id);
			return project ? { data: project } : undefined;
		},
	});
}
