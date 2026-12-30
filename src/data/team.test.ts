import { describe, expect, it } from "vitest";
import { initials, TEAM } from "./team";

describe("team", () => {
	it("lists nobody twice", () => {
		const handles = TEAM.map((member) => member.github.toLowerCase());
		expect(new Set(handles).size).toBe(handles.length);
	});

	it.each(TEAM)("$name has a name, a role and a GitHub username", (member) => {
		expect(member.name.trim()).not.toBe("");
		expect(member.role.trim()).not.toBe("");
		expect(member.github).toMatch(/^[a-z\d](?:[a-z\d-]*[a-z\d])?$/i);
	});

	it.each(TEAM)("$name's other links are complete", (member) => {
		if (member.linkedin !== undefined) {
			expect(member.linkedin).toMatch(/^[\p{L}\d-]+$/u);
		}
		if (member.x !== undefined) {
			expect(member.x).toMatch(/^\w{1,15}$/);
		}
		if (member.website !== undefined) {
			expect(new URL(member.website).protocol).toBe("https:");
		}
	});

	it("uses the first and last names for initials", () => {
		expect(initials("Prince Oforh Asiedu")).toBe("PA");
		expect(initials("Ama")).toBe("A");
	});
});
