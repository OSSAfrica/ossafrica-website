// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
	createMemoryHistory,
	createRootRoute,
	createRoute,
	createRouter,
	Outlet,
	RouterProvider,
} from "@tanstack/react-router";
import {
	cleanup,
	fireEvent,
	render,
	screen,
	waitFor,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import snapshotFile from "../../data/projects-snapshot.json";
import {
	assertSnapshot,
	type ProjectSnapshot,
	projectRevision,
} from "../../lib/project-snapshot";
import { Route as RootRoute } from "../../routes/__root";
import { routeTree } from "../../routeTree.gen";
import ErrorPage from "./ErrorPage";

assertSnapshot(snapshotFile);
const snapshot: ProjectSnapshot = snapshotFile;

vi.mock("../layout/MainLayout", () => ({ default: () => <Outlet /> }));

beforeEach(() => {
	vi.stubGlobal("scrollTo", vi.fn());
});

afterEach(() => {
	cleanup();
	vi.unstubAllGlobals();
});

async function visit(path: string) {
	const client = new QueryClient({
		defaultOptions: { queries: { retryDelay: 0, gcTime: 0 } },
	});
	const router = createRouter({
		routeTree,
		history: createMemoryHistory({ initialEntries: [path] }),
	});
	await router.load();
	render(
		<QueryClientProvider client={client}>
			<RouterProvider router={router} />
		</QueryClientProvider>,
	);
	return { router, client };
}

describe("route recovery", () => {
	it("waits for the live catalog before resolving a new project on a direct URL", async () => {
		let resolve!: (value: Response) => void;
		vi.stubGlobal(
			"fetch",
			vi.fn(
				() =>
					new Promise<Response>((done) => {
						resolve = done;
					}),
			),
		);
		const data = [
			...snapshot.data,
			{
				...snapshot.data[0],
				id: "OSSAfrica/funkwiz",
				attributes: {
					...snapshot.data[0].attributes,
					title: "funkwiz",
					readme: null,
				},
			},
		];
		await visit("/projects/OSSAfrica%2Ffunkwiz");
		expect(screen.queryByText("We couldn’t find this project")).toBeNull();
		resolve(
			Response.json({
				data,
				meta: {
					...snapshot.meta,
					generatedAt: new Date().toISOString(),
					projectCount: data.length,
					revision: projectRevision(data),
				},
			}),
		);
		expect(await screen.findByText("About This Project")).toBeTruthy();
		expect(screen.getByText("funkwiz")).toBeTruthy();
	});

	it("offers project navigation when a successful live check finds no project", async () => {
		vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json(snapshot)));
		await visit("/projects/OSSAfrica%2Fmissing");
		expect(
			await screen.findByRole("heading", {
				name: "We couldn’t find this project",
			}),
		).toBeTruthy();
		expect(
			screen
				.getByRole("link", { name: "Browse projects" })
				.getAttribute("href"),
		).toBe("/projects");
		expect(screen.queryByText("Hide Error")).toBeNull();
	});

	it("shows a retryable failure instead of a missing-project message when the API fails", async () => {
		const fetch = vi.fn().mockRejectedValue(new TypeError("Failed to fetch"));
		vi.stubGlobal("fetch", fetch);
		await visit("/projects/OSSAfrica%2Fmissing");
		expect(
			await screen.findByRole("heading", {
				name: "We couldn’t load this page",
			}),
		).toBeTruthy();
		const count = fetch.mock.calls.length;
		fireEvent.click(screen.getByRole("button", { name: "Try again" }));
		await waitFor(() => expect(fetch.mock.calls.length).toBeGreaterThan(count));
	});

	it("keeps saved project details visible after a refresh failure", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn().mockRejectedValue(new TypeError("Failed to fetch")),
		);
		await visit(`/projects/${encodeURIComponent(snapshot.data[0].id)}`);
		expect(await screen.findByText("About This Project")).toBeTruthy();
		await screen.findByRole("button", { name: "Try again" });
		expect(screen.getByText("About This Project")).toBeTruthy();
	});

	it.each(["/does-not-exist", "/events/missing-event"])(
		"shows a useful 404 at %s",
		async (path) => {
			await visit(path);
			expect(
				await screen.findByRole("heading", {
					name: "This path doesn’t lead anywhere",
				}),
			).toBeTruthy();
			expect(
				screen.getByRole("link", { name: "Return home" }).getAttribute("href"),
			).toBe("/");
		},
	);

	it("catches unexpected render failures with the configured root error page", async () => {
		const onError = vi.spyOn(console, "error").mockImplementation(() => {});
		const onWarn = vi.spyOn(console, "warn").mockImplementation(() => {});
		try {
			const root = createRootRoute({
				errorComponent: RootRoute.options.errorComponent,
				notFoundComponent: RootRoute.options.notFoundComponent,
				component: () => <Outlet />,
			});
			const broken = createRoute({
				getParentRoute: () => root,
				path: "/broken",
				component: () => {
					throw new Error("Private diagnostic detail");
				},
			});
			const router = createRouter({
				routeTree: root.addChildren([broken]),
				history: createMemoryHistory({ initialEntries: ["/broken"] }),
			});
			await router.load();
			render(<RouterProvider router={router} />);
			expect(
				await screen.findByRole("heading", {
					name: "We couldn’t load this page",
				}),
			).toBeTruthy();
			expect(screen.queryByText("Private diagnostic detail")).toBeNull();
			expect(screen.queryByText("Hide Error")).toBeNull();
		} finally {
			onError.mockRestore();
			onWarn.mockRestore();
		}
	});

	it("lets visitors retry unexpected errors without displaying raw error details", () => {
		const reset = vi.fn();
		render(<ErrorPage reset={reset} />);
		fireEvent.click(screen.getByRole("button", { name: "Try again" }));
		expect(reset).toHaveBeenCalledOnce();
		expect(screen.queryByText("Hide Error")).toBeNull();
	});
});
