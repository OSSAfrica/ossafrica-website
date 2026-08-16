import {
	type Contributor,
	GITHUB_API_BASE,
	GITHUB_ORG,
	type GithubRepo,
	parseLastPage,
} from "./projects";

const GITHUB_TOKEN = import.meta.env.VITE_GITHUB_TOKEN as string | undefined;

async function githubRequest(path: string, accept: string): Promise<Response> {
	const headers: Record<string, string> = {
		Accept: accept,
		"X-GitHub-Api-Version": "2022-11-28",
	};
	if (GITHUB_TOKEN) {
		headers.Authorization = `Bearer ${GITHUB_TOKEN}`;
	}
	return fetch(`${GITHUB_API_BASE}${path}`, { headers });
}

export async function githubFetch<T>(path: string): Promise<T> {
	const response = await githubRequest(path, "application/vnd.github+json");
	if (!response.ok) {
		throw new Error(
			`GitHub API error: ${response.status} ${response.statusText}`,
		);
	}
	return response.json();
}

export function fetchOrgRepos(): Promise<GithubRepo[]> {
	return githubFetch<GithubRepo[]>(
		`/orgs/${GITHUB_ORG}/repos?per_page=100&sort=updated`,
	);
}

export function fetchRepoLanguages(
	fullName: string,
): Promise<Record<string, number>> {
	return githubFetch<Record<string, number>>(`/repos/${fullName}/languages`);
}

export function fetchExternalRepo(fullName: string): Promise<GithubRepo> {
	return githubFetch<GithubRepo>(`/repos/${fullName}`);
}

export async function fetchContributorsCount(
	fullName: string,
): Promise<number> {
	const response = await githubRequest(
		`/repos/${fullName}/contributors?per_page=1&anon=1`,
		"application/vnd.github+json",
	);
	if (!response.ok) {
		return 0;
	}
	return parseLastPage(response.headers.get("Link"));
}

export function fetchContributors(fullName: string): Promise<Contributor[]> {
	return githubFetch<Contributor[]>(
		`/repos/${fullName}/contributors?per_page=12`,
	);
}

export async function fetchReadme(fullName: string): Promise<string | null> {
	const response = await githubRequest(
		`/repos/${fullName}/readme`,
		"application/vnd.github.raw",
	);
	if (!response.ok) {
		return null;
	}
	return response.text();
}
