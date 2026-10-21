import { type QueryFunctionContext, useQuery } from "@tanstack/react-query";
import snapshotFile from "@/data/projects-snapshot.json";
import {
	assertRequiredProjects,
	assertSnapshot,
	type ProjectSnapshot,
} from "@/lib/project-snapshot";

export type {
	LanguageBreakdown,
	ProjectAttributes,
	ProjectResource,
	ProjectStatus,
} from "@/lib/projects";

const FIVE_MINUTES = 5 * 60 * 1000;
assertSnapshot(snapshotFile);
const snapshot: ProjectSnapshot = snapshotFile;

export async function fetchFromApi(
	previous: ProjectSnapshot = snapshot,
): Promise<ProjectSnapshot> {
	const response = await fetch("/api/projects.json", {
		headers: { Accept: "application/json" },
		signal: AbortSignal.timeout(8000),
	});
	if (!response.ok) {
		throw new Error(`Projects API error: ${response.status}`);
	}
	const contentType = response.headers.get("content-type") ?? "";
	if (!contentType.includes("application/json")) {
		throw new Error("Projects API did not return JSON");
	}
	const payload: unknown = await response.json();
	assertSnapshot(payload);
	assertRequiredProjects(
		payload.data,
		previous.data.map((p) => p.id),
	);
	if (
		Date.parse(payload.meta.generatedAt) < Date.parse(previous.meta.generatedAt)
	) {
		throw new Error("Projects endpoint returned an older snapshot");
	}
	return payload;
}

const projectQuery = {
	queryKey: ["projects"],
	queryFn: ({ client }: QueryFunctionContext) =>
		fetchFromApi(
			client.getQueryData<ProjectSnapshot>(["projects"]) ?? snapshot,
		),
	initialData: snapshot,
	// Render the bundled list immediately and check the deployed snapshot in the background.
	initialDataUpdatedAt: 0,
	staleTime: FIVE_MINUTES,
	retry: 1,
};

export function useProjects() {
	return useQuery({
		...projectQuery,
	});
}

export function useProject(id: string) {
	return useQuery({
		...projectQuery,
		enabled: !!id,
		select: (data) => {
			const project = data.data.find((p) => p.id === id);
			return project ? { data: project } : undefined;
		},
	});
}
