// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import ProjectReadme from "./ProjectReadme";

afterEach(cleanup);
const props = { owner: "OSSAfrica", repo: "skillguard", defaultBranch: "main" };

describe("project README rendering", () => {
	it("preserves collapsible Markdown recordings and their state across refreshes", () => {
		const markdown =
			"<details>\n<summary>View CLI recordings</summary>\n\n### Help command\n\n![Help](vhs/help.gif)\n\n</details>";
		const { container, rerender } = render(
			<ProjectReadme {...props} markdown={markdown} />,
		);
		const details = container.querySelector("details");
		expect(details?.open).toBe(false);
		expect(details?.querySelector("h3")?.textContent).toBe("Help command");
		expect(screen.getByAltText("Help").getAttribute("src")).toBe(
			"https://raw.githubusercontent.com/OSSAfrica/skillguard/main/vhs/help.gif",
		);
		if (!details) throw new Error("Missing recordings disclosure");
		details.open = true;
		fireEvent(details, new Event("toggle"));
		rerender(
			<ProjectReadme
				{...props}
				markdown={`${markdown}\n\nUpdated documentation`}
			/>,
		);
		expect(container.querySelector("details")).toBe(details);
		expect(details.open).toBe(true);
	});

	it("sanitizes embedded HTML while retaining safe details, images, and links", () => {
		const markdown =
			'<details open><summary onclick="alert(1)">Examples</summary><script>alert(1)</script><iframe src="https://example.com"></iframe><img src="docs/demo.png" onerror="alert(1)"><a href="javascript:alert(1)">unsafe link</a></details>';
		const { container } = render(
			<ProjectReadme {...props} markdown={markdown} />,
		);
		expect(container.querySelector("details")?.open).toBe(true);
		expect(
			container.querySelector("script, iframe, [onerror], [onclick]"),
		).toBeNull();
		expect(screen.getByText("unsafe link").getAttribute("href")).toBeNull();
		expect(container.querySelector("img")?.getAttribute("src")).toContain(
			"/main/docs/demo.png",
		);
	});

	it("retains normal fenced code, inline code, and GFM tables", () => {
		const markdown =
			'Use `skillguard scan`.\n\n```sh\necho "<script>example</script>"\n```\n\n| Name | Link |\n| --- | --- |\n| Guide | [Read](docs/guide.md) |';
		const { container } = render(
			<ProjectReadme {...props} markdown={markdown} />,
		);
		expect(container.querySelector("pre")?.textContent).toContain(
			"<script>example</script>",
		);
		expect(container.querySelector("script")).toBeNull();
		expect(container.querySelector("table")?.textContent).toContain("Guide");
		expect(
			screen.getByRole("link", { name: "Read" }).getAttribute("href"),
		).toBe("https://github.com/OSSAfrica/skillguard/blob/main/docs/guide.md");
	});

	it("shows em dashes as hyphens, except in code", () => {
		const { container } = render(
			<ProjectReadme
				{...props}
				markdown={
					"# Tool — a guide\n\n- **Proxy** — routes `a — b` traffic\n\n```\nApp.kt — screen\n```"
				}
			/>,
		);
		expect(container.querySelector("h1")?.textContent).toBe("Tool - a guide");
		expect(container.querySelector("li")?.textContent).toBe(
			"Proxy - routes a — b traffic",
		);
		expect(container.querySelector("pre")?.textContent).toContain(
			"App.kt — screen",
		);
	});
});
