/// <reference types="@cloudflare/workers-types" />

import externalProjectsFile from "../../src/data/external-projects.json";
import {
  buildProjects,
  contentHash,
  type Contributor,
  type ExternalProjectFile,
  GITHUB_API_BASE,
  GITHUB_ORG,
  type GithubRepo,
  parseLastPage,
  type ProjectsResponse,
} from "../../src/lib/projects";

const CACHE_TTL_SECONDS = 6 * 60 * 60;
const CACHE_CONTROL = "public, max-age=300";

// Key includes a hash of the bundled external-projects.json so any change
// to that file busts the cache automatically on the next deploy.
const kvKey = `projects:${contentHash(JSON.stringify(externalProjectsFile))}`;
// Non-expiring copy of the last good payload, served when GitHub is down or
// the token is rejected so the projects page keeps working.
const staleKvKey = `${kvKey}:stale`;

function jsonResponse(body: unknown, cacheControl = CACHE_CONTROL): Response {
  return new Response(JSON.stringify(body), {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": cacheControl,
    },
  });
}

async function githubRequest(
  path: string,
  accept: string,
  token?: string,
): Promise<Response> {
  const headers: Record<string, string> = {
    Accept: accept,
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "oss-africa-website",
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

  console.log("[/api/projects] Request received, fetching projects...");

  // --- KV cache check ---
  if (env.OSSAFRICA_WEBSITE_KV) {
    const cached = await env.OSSAFRICA_WEBSITE_KV.get(kvKey, "json");
    if (cached) {
      return jsonResponse(cached);
    }
  }

  const token = env.GITHUB_TOKEN;
  if (!token) {
    console.error("[/api/projects] GITHUB_TOKEN not set");
    return serveStale(env);
  }

  try {
    const [orgRepos, externalFile] = await Promise.all([
      githubFetch<GithubRepo[]>(
        `/orgs/${GITHUB_ORG}/repos?per_page=100&sort=updated`,
        token,
      ),
      Promise.resolve(externalProjectsFile as ExternalProjectFile),
    ]);

    const projects = await buildProjects(orgRepos, externalFile, {
      getExternalRepo: (fullName) =>
        githubFetch<GithubRepo>(`/repos/${fullName}`, token).catch(
          () => null,
        ),
      getLanguages: (fullName) =>
        githubFetch<Record<string, number>>(
          `/repos/${fullName}/languages`,
          token,
        ).catch(() => ({})),
      getContributorsCount: (fullName) =>
        fetchContributorsCount(fullName, token),
      getContributors: (fullName) =>
        githubFetch<Contributor[]>(
          `/repos/${fullName}/contributors?per_page=12`,
          token,
        ).catch(() => []),
      getReadme: (fullName) => fetchReadme(fullName, token),
    });

    const payload: ProjectsResponse = { data: projects };

    if (env.OSSAFRICA_WEBSITE_KV) {
      const body = JSON.stringify(payload);
      await Promise.all([
        env.OSSAFRICA_WEBSITE_KV.put(kvKey, body, {
          expirationTtl: CACHE_TTL_SECONDS,
        }),
        env.OSSAFRICA_WEBSITE_KV.put(staleKvKey, body),
      ]);
    }

    return jsonResponse(payload);
  } catch (err) {
    console.error("[/api/projects] GitHub API fetch failed:", err);
    return serveStale(env);
  }
};

async function serveStale(env: Env): Promise<Response> {
  const stale = env.OSSAFRICA_WEBSITE_KV
    ? await env.OSSAFRICA_WEBSITE_KV.get(staleKvKey, "json")
    : null;
  if (stale) {
    return jsonResponse(stale);
  }
  return new Response(
    JSON.stringify({ data: [], error: "GitHub API unavailable" }),
    {
      status: 502,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
      },
    },
  );
}
