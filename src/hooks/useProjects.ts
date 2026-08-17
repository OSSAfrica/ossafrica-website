import { useQuery } from "@tanstack/react-query";
import { type ProjectsResponse } from "@/lib/projects";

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

export function useProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: fetchFromApi,
    staleTime: FIVE_MINUTES,
  });
}

export function useProject(id: string) {
  return useQuery({
    queryKey: ["projects"],
    queryFn: fetchFromApi,
    staleTime: FIVE_MINUTES,
    enabled: !!id,
    select: (data) => {
      const project = data.data.find((p) => p.id === id);
      return project ? { data: project } : undefined;
    },
  });
}
