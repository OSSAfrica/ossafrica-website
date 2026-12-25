import { describe, expect, it } from "vitest";
import { VOLUNTEER_TEAMS } from "./volunteer";

describe("volunteer roles", () => {
	const roles = VOLUNTEER_TEAMS.flatMap((team) => team.roles);

	it("has no duplicate teams or roles", () => {
		const teams = VOLUNTEER_TEAMS.map((team) => team.name.toLowerCase());
		const titles = roles.map((role) => role.title.toLowerCase());
		expect(new Set(teams).size).toBe(teams.length);
		expect(new Set(titles).size).toBe(titles.length);
	});

	it.each(roles)("$title has a title and a description", (role) => {
		expect(role.title.trim()).not.toBe("");
		expect(role.description.trim()).not.toBe("");
	});
});
