import {
	assertRequiredProjects,
	assertSnapshot,
	type ProjectSnapshot,
	projectRevision,
} from "./project-snapshot.ts";
import {
	buildProjects,
	type Contributor,
	type ExternalProjectFile,
	GITHUB_API_BASE,
	GITHUB_ORG,
	type GithubRepo,
	ORG_META_REPOS,
	parseLastPage,
} from "./projects.ts";

/** Request state is scoped to one refresh, shared by all its enrichment calls. */
export async function refreshProjects(options: {
	baseline: ProjectSnapshot;
	external: ExternalProjectFile;
	sourceCommit: string;
	token?: string;
	requiredIds?: string[];
}) {
	let requestCount = 0;
	let active = 0;
	const waiting: (() => void)[] = [];
	const errors: string[] = [];
	async function request(
		path: string,
		accept = "application/vnd.github+json",
	): Promise<Response> {
		if (active >= 4)
			await new Promise<void>((resolve) => waiting.push(resolve));
		active++;
		try {
			for (let attempt = 0; attempt < 3; attempt++) {
				// Reserve room below the Free plan's 50-subrequest ceiling for KV,
				// redirects, and diagnostics. Never publish a partial refresh.
				if (++requestCount > 40)
					throw new Error(
						"GitHub request budget exceeded; previous projects retained",
					);
				const response = await fetch(`${GITHUB_API_BASE}${path}`, {
					headers: {
						Accept: accept,
						"X-GitHub-Api-Version": "2022-11-28",
						"User-Agent": "ossafrica-project-sync",
						...(options.token
							? { Authorization: `Bearer ${options.token}` }
							: {}),
					},
					signal: AbortSignal.timeout(15_000),
				});
				if (response.ok || response.status === 404) return response;
				const message = `GitHub ${response.status} for ${path}; rate limit remaining=${response.headers.get("x-ratelimit-remaining") ?? "unknown"}, reset=${response.headers.get("x-ratelimit-reset") ?? "unknown"}`;
				await response.body?.cancel();
				if ((response.status < 500 && response.status !== 429) || attempt === 2)
					throw new Error(message);
				await new Promise((resolve) =>
					setTimeout(resolve, (attempt + 1) * 1000),
				);
			}
			throw new Error("GitHub retry limit reached");
		} finally {
			active--;
			waiting.shift()?.();
		}
	}
	async function json<T>(path: string): Promise<T> {
		const response = await request(path);
		if (!response.ok) throw new Error(`GitHub ${response.status} for ${path}`);
		return response.status === 204 ? ([] as T) : response.json();
	}
	async function checked<T>(label: string, fn: () => Promise<T>): Promise<T> {
		try {
			return await fn();
		} catch (error) {
			errors.push(
				`${label}: ${error instanceof Error ? error.message : String(error)}`,
			);
			throw error;
		}
	}
	const orgRepos: GithubRepo[] = [];
	for (let page = 1; ; page++) {
		const repos = await json<(GithubRepo & { private: boolean })[]>(
			`/orgs/${GITHUB_ORG}/repos?type=public&per_page=100&sort=full_name&page=${page}`,
		);
		orgRepos.push(
			...repos.filter(
				(repo) => repo.private === false && !ORG_META_REPOS.has(repo.name),
			),
		);
		if (repos.length < 100) break;
	}
	const data = await buildProjects(orgRepos, options.external, {
		getExternalRepo: (name) =>
			checked(name, async () => {
				const repo = await json<GithubRepo & { private: boolean }>(
					`/repos/${name}`,
				);
				if (repo.private !== false)
					throw new Error("Refusing to publish a private repository");
				return repo;
			}),
		getLanguages: (name) =>
			checked(`${name} languages`, () =>
				json<Record<string, number>>(`/repos/${name}/languages`),
			),
		getContributors: (name) =>
			checked(`${name} contributors`, () =>
				json<Contributor[]>(`/repos/${name}/contributors?per_page=12`),
			),
		getContributorsCount: (name) =>
			checked(`${name} contributor count`, async () => {
				const response = await request(
					`/repos/${name}/contributors?per_page=1&anon=1`,
				);
				if (!response.ok) throw new Error(`GitHub ${response.status}`);
				const count = parseLastPage(response.headers.get("Link"));
				if (count) {
					await response.body?.cancel();
					return count;
				}
				return response.status === 204
					? 0
					: ((await response.json()) as unknown[]).length;
			}),
		getReadme: (name) =>
			checked(`${name} README`, async () => {
				const response = await request(
					`/repos/${name}/readme`,
					"application/vnd.github.raw",
				);
				if (response.status === 404) {
					await response.body?.cancel();
					return null;
				}
				return response.text();
			}),
	});
	if (errors.length) throw new Error(errors.join("\n"));
	const snapshot: ProjectSnapshot = {
		data,
		meta: {
			schemaVersion: 1,
			generatedAt: new Date().toISOString(),
			revision: projectRevision(data),
			sourceCommit: options.sourceCommit,
			projectCount: data.length,
		},
	};
	assertSnapshot(snapshot);
	const required = [
		...options.baseline.data.map((p) => p.id),
		...(options.requiredIds ?? []),
		...options.external.projects.map((p) => p.full_name),
	];
	assertRequiredProjects(data, required);
	const previousIds = new Set(
		options.baseline.data.map((p) => p.id.toLowerCase()),
	);
	return {
		snapshot,
		requestCount,
		added: data
			.filter((p) => !previousIds.has(p.id.toLowerCase()))
			.map((p) => p.id),
	};
}
