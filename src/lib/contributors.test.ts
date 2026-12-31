import { describe, expect, it } from "vitest";
import type { ProjectResource } from "@/lib/projects";
import { projectContributors } from "./contributors";

const project = (people: [string, number][], is_external = false) =>
	({
		attributes: {
			is_external,
			contributors: people.map(([login, contributions]) => ({
				login,
				contributions,
			})),
		},
	}) as unknown as ProjectResource;

describe("project contributors", () => {
	it("lists each person once, most active first, without bots", () => {
		const people = projectContributors([
			project([
				["ama", 2],
				["kofi", 5],
				["dependabot[bot]", 50],
			]),
			project([
				["ama", 4],
				["goreleaserbot", 89],
			]),
		]);
		expect(people.map((p) => [p.login, p.contributions])).toEqual([
			["ama", 6],
			["kofi", 5],
		]);
	});

	it("leaves out projects that aren't ours", () => {
		expect(projectContributors([project([["ama", 1]], true)])).toEqual([]);
	});
});
