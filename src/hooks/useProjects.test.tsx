// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import snapshotFile from "../data/projects-snapshot.json";
import {
	assertSnapshot,
	type ProjectSnapshot,
	projectRevision,
} from "../lib/project-snapshot";
import { fetchFromApi, useProject, useProjects } from "./useProjects";

assertSnapshot(snapshotFile);
const snapshot: ProjectSnapshot = snapshotFile;

afterEach(() => {
	cleanup();
	vi.unstubAllGlobals();
});

function wrapper({ children }: { children: ReactNode }) {
	const client = new QueryClient({
		defaultOptions: { queries: { retryDelay: 0, gcTime: 0 } },
	});
	return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

describe("projects during an outage", () => {
	it("does not replace a newer saved list with an older bundled fallback", async () => {
		const data = [
			...snapshot.data,
			{ ...snapshot.data[0], id: "OSSAfrica/new-project" },
		];
		const previous: ProjectSnapshot = {
			data,
			meta: {
				...snapshot.meta,
				generatedAt: new Date().toISOString(),
				projectCount: data.length,
				revision: projectRevision(data),
			},
		};
		vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json(snapshot)));
		await expect(fetchFromApi(previous)).rejects.toThrow(
			"Projects disappeared",
		);
	});
	it("renders saved projects immediately and keeps them after repeated 502s", async () => {
		vi.stubGlobal(
			"fetch",
			vi
				.fn()
				.mockResolvedValue(new Response("error code: 502", { status: 502 })),
		);
		const { result } = renderHook(() => useProjects(), { wrapper });
		expect(result.current.data?.data).toEqual(snapshot.data);
		expect(result.current.isLoading).toBe(false);
		await waitFor(() => expect(result.current.isError).toBe(true));
		expect(result.current.data?.data).toEqual(snapshot.data);
	});
	it("keeps a project detail available when offline", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn().mockRejectedValue(new TypeError("Failed to fetch")),
		);
		const { result } = renderHook(() => useProject(snapshot.data[0].id), {
			wrapper,
		});
		expect(result.current.data?.data.id).toBe(snapshot.data[0].id);
		await waitFor(() => expect(result.current.isError).toBe(true));
		expect(result.current.data?.data.id).toBe(snapshot.data[0].id);
	});
	it("rejects an HTML response from an SPA fallback", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn().mockResolvedValue(
				new Response("<html></html>", {
					headers: { "Content-Type": "text/html" },
				}),
			),
		);
		await expect(fetchFromApi()).rejects.toThrow("did not return JSON");
	});
	it("rejects a valid snapshot that silently loses a project", async () => {
		const data = snapshot.data.slice(1);
		vi.stubGlobal(
			"fetch",
			vi.fn().mockResolvedValue(
				Response.json({
					data,
					meta: {
						...snapshot.meta,
						projectCount: data.length,
						revision: projectRevision(data),
					},
				}),
			),
		);
		await expect(fetchFromApi()).rejects.toThrow("Projects disappeared");
	});
	it("accepts a complete deployed snapshot", async () => {
		vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json(snapshot)));
		await expect(fetchFromApi()).resolves.toEqual(snapshot);
	});
});
