export const GITHUB_API_BASE = "https://api.github.com";
export const GITHUB_ORG = "OSSAfrica";

export const ORG_META_REPOS = new Set([
	".github",
	"Governance",
	"community",
	"artwork",
]);

export interface LanguageBreakdown {
	name: string;
	bytes: number;
	percentage: number;
}

export type ProjectStatus =
	| "active"
	| "seeking_contributors"
	| "completed"
	| "archived";

export interface ProjectAttributes {
  title: string;
  description: string;
  long_description: string;
  status: ProjectStatus;
  is_external: boolean;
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
	contributors: Contributor[];
	language_breakdown: LanguageBreakdown[];
	readme: string | null;
	default_branch: string;
	created_at: string;
	updated_at: string;
}

export interface ProjectResource {
	id: string;
	type: string;
	attributes: ProjectAttributes;
}

export interface ProjectsResponse {
	data: ProjectResource[];
}

export interface Contributor {
	login: string;
	avatar_url: string;
	html_url: string;
	contributions: number;
}

export interface GithubRepo {
	name: string;
	full_name: string;
	html_url: string;
	description: string | null;
	owner: {
		avatar_url: string;
	};
	homepage: string | null;
	stargazers_count: number;
	forks_count: number;
	open_issues_count: number;
	license: {
		spdx_id: string | null;
	} | null;
	topics: string[];
	archived: boolean;
	language: string | null;
	pushed_at: string | null;
	default_branch: string;
	created_at: string;
	updated_at: string;
}

export interface ExternalProject {
	full_name: string;
	status?: ProjectStatus;
	description?: string;
	long_description?: string;
	tags?: string[];
	homepage?: string;
	logo?: string | null;
}

export interface ExternalProjectFile {
	$comment?: string;
	projects: ExternalProject[];
}

export function languageBreakdownFrom(
	languages: Record<string, number>,
): LanguageBreakdown[] {
	const total = Object.values(languages).reduce((sum, bytes) => sum + bytes, 0);
	if (total === 0) {
		return [];
	}
	return Object.entries(languages)
		.map(([name, bytes]) => ({
			name,
			bytes,
			percentage: Math.round((bytes / total) * 100),
		}))
		.sort((a, b) => b.bytes - a.bytes);
}

export function repoToProject(
  repo: GithubRepo,
  languages: Record<string, number>,
  contributorsCount = 0,
  readme: string | null = null,
  contributors: Contributor[] = [],
	isExternal = false,
): ProjectResource {
  return {
    id: repo.full_name,
    type: "project",
    attributes: {
      title: repo.name,
      description: repo.description ?? "",
      long_description: repo.description ?? "",
      status: repo.archived ? "archived" : "active",
      is_external: isExternal,
			logo: null,
			github_url: repo.html_url,
			github_avatar_url: repo.owner.avatar_url,
			github_stars: repo.stargazers_count,
			github_forks: repo.forks_count,
			open_issues_count: repo.open_issues_count,
			license: repo.license?.spdx_id ?? "",
			homepage_url: repo.homepage ?? "",
			last_pushed_at: repo.pushed_at ?? null,
			tags: [...repo.topics],
			contributors_count: contributorsCount,
			contributors,
			language_breakdown: languageBreakdownFrom(languages),
			readme,
			default_branch: repo.default_branch,
			created_at: repo.created_at,
			updated_at: repo.updated_at,
		},
	};
}

export function applyExternalOverrides(
	project: ProjectResource,
	external: ExternalProject,
): ProjectResource {
	const a = project.attributes;
	return {
		...project,
		attributes: {
			...a,
			status: external.status ?? a.status,
			description: external.description ?? a.description,
			long_description: external.long_description ?? a.long_description,
			tags: external.tags ? [...external.tags] : a.tags,
			homepage_url: external.homepage ?? a.homepage_url,
			logo: external.logo ?? a.logo,
		},
	};
}

export function placeholderRepo(external: ExternalProject): GithubRepo {
	return {
		name: external.full_name.split("/").pop() ?? external.full_name,
		full_name: external.full_name,
		html_url: `https://github.com/${external.full_name}`,
		description: external.description ?? null,
		owner: { avatar_url: "" },
		homepage: external.homepage ?? null,
		stargazers_count: 0,
		forks_count: 0,
		open_issues_count: 0,
		license: null,
		topics: external.tags ?? [],
		archived: false,
		language: null,
		pushed_at: null,
		default_branch: "main",
		created_at: new Date().toISOString(),
		updated_at: new Date().toISOString(),
	};
}

export function parseLastPage(linkHeader: string | null): number {
	if (!linkHeader) {
		return 0;
	}
	const match = linkHeader.match(/page=(\d+)>;\s*rel="last"/);
	return match ? Number(match[1]) : 0;
}

export function contentHash(input: string): string {
	let hash = 0x811c9dc5;
	for (let i = 0; i < input.length; i++) {
		hash ^= input.charCodeAt(i);
		hash = Math.imul(hash, 0x01000193);
	}
	return (hash >>> 0).toString(16).padStart(8, "0");
}

export interface ProjectEnricher {
	getExternalRepo: (fullName: string) => Promise<GithubRepo | null>;
	getLanguages: (fullName: string) => Promise<Record<string, number>>;
	getContributorsCount: (fullName: string) => Promise<number>;
	getContributors: (fullName: string) => Promise<Contributor[]>;
	getReadme: (fullName: string) => Promise<string | null>;
}

export async function buildProjects(
	orgRepos: GithubRepo[],
	externalFile: ExternalProjectFile,
	enricher: ProjectEnricher,
): Promise<ProjectResource[]> {
	const orgProjects = await Promise.all(
		orgRepos
			.filter((repo) => !ORG_META_REPOS.has(repo.name))
			.map(async (repo) => {
				const [languages, contributorsCount, readme, contributors] =
					await Promise.all([
						enricher.getLanguages(repo.full_name).catch(() => ({})),
						enricher.getContributorsCount(repo.full_name).catch(() => 0),
						enricher.getReadme(repo.full_name).catch(() => null),
						enricher.getContributors(repo.full_name).catch(() => []),
					]);
				return repoToProject(
					repo,
					languages,
					contributorsCount,
					readme,
					contributors,
				);
			}),
	);

  const externalProjects = await Promise.all(
    externalFile.projects.map(async (entry) => {
      const repo = await enricher
        .getExternalRepo(entry.full_name)
        .catch(() => null);
      if (!repo) {
        return applyExternalOverrides(
          repoToProject(placeholderRepo(entry), {}, 0, null, [], true),
          entry,
        );
      }
      // Use the declared full_name as the canonical slug/API path - GitHub
      // can return a mismatched full_name after following redirects.
      const normalizedRepo = { ...repo, full_name: entry.full_name };
      const [languages, contributorsCount, readme, contributors] =
        await Promise.all([
          enricher.getLanguages(entry.full_name).catch(() => ({})),
          enricher.getContributorsCount(entry.full_name).catch(() => 0),
          enricher.getReadme(entry.full_name).catch(() => null),
          enricher.getContributors(entry.full_name).catch(() => []),
        ]);
      return applyExternalOverrides(
        repoToProject(
          normalizedRepo,
          languages,
          contributorsCount,
          readme,
          contributors,
					true,
        ),
        entry,
      );
    }),
  );

	return [...orgProjects, ...externalProjects];
}
