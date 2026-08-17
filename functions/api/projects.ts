/// <reference types="@cloudflare/workers-types" />

import externalProjectsFile from "@/data/external-projects.json";
import {
  buildProjects,
  type Contributor,
  type ExternalProjectFile,
  GITHUB_API_BASE,
  GITHUB_ORG,
  type GithubRepo,
  parseLastPage,
  type ProjectsResponse,
} from "@/lib/projects";

const KV_KEY = "projects";
const CACHE_TTL_SECONDS = 6 * 60 * 60;
const CACHE_CONTROL = "public, max-age=300";

async function githubRequest(
  path: string,
  accept: string,
  token?: string,
): Promise<Response> {
  const headers: Record<string, string> = {
    Accept: accept,
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return fetch(`${GITHUB_API_BASE}${path}`, { headers });
}

async function githubFetch<T>(path: string, token?: string): Promise<T> {
  const response = await githubRequest(
    path,
    "application/vnd.github+json",
    token,
  );
  if (!response.ok) {
    throw new Error(
      `GitHub API error: ${response.status} ${response.statusText}`,
    );
  }
  return response.json();
}

async function fetchContributorsCount(
  fullName: string,
  token?: string,
): Promise<number> {
  const response = await githubRequest(
    `/repos/${fullName}/contributors?per_page=1&anon=1`,
    "application/vnd.github+json",
    token,
  );
  if (!response.ok) {
    return 0;
  }
  return parseLastPage(response.headers.get("Link"));
}

async function fetchReadme(
  fullName: string,
  token?: string,
): Promise<string | null> {
  const response = await githubRequest(
    `/repos/${fullName}/readme`,
    "application/vnd.github.raw",
    token,
  );
  if (!response.ok) {
    return null;
  }
  return response.text();
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const { env } = context;

  if (env.OSSAFRICA_WEBSITE_KV) {
    const cached = await env.OSSAFRICA_WEBSITE_KV.get(KV_KEY, "json");
    if (cached) {
      return new Response(JSON.stringify(cached), {
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": CACHE_CONTROL,
        },
      });
    }
  }

  const [orgRepos, externalFile] = await Promise.all([
    githubFetch<GithubRepo[]>(
      `/orgs/${GITHUB_ORG}/repos?per_page=100&sort=updated`,
      env.GITHUB_TOKEN,
    ),
    Promise.resolve(externalProjectsFile as ExternalProjectFile),
  ]);

  const projects = await buildProjects(orgRepos, externalFile, {
    getExternalRepo: (fullName) =>
      githubFetch<GithubRepo>(`/repos/${fullName}`, env.GITHUB_TOKEN).catch(
        () => null,
      ),
    getLanguages: (fullName) =>
      githubFetch<Record<string, number>>(
        `/repos/${fullName}/languages`,
        env.GITHUB_TOKEN,
      ).catch(() => ({})),
    getContributorsCount: (fullName) =>
      fetchContributorsCount(fullName, env.GITHUB_TOKEN),
    getContributors: (fullName) =>
      githubFetch<Contributor[]>(
        `/repos/${fullName}/contributors?per_page=12`,
        env.GITHUB_TOKEN,
      ).catch(() => []),
    getReadme: (fullName) => fetchReadme(fullName, env.GITHUB_TOKEN),
  });

  const payload: ProjectsResponse = { data: projects };

  if (env.OSSAFRICA_WEBSITE_KV) {
    await env.OSSAFRICA_WEBSITE_KV.put(KV_KEY, JSON.stringify(payload), {
      expirationTtl: CACHE_TTL_SECONDS,
    });
  }

  return new Response(JSON.stringify(payload), {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": CACHE_CONTROL,
    },
  });
};
