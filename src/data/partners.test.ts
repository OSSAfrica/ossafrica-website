import { describe, expect, it } from "vitest";
import { PARTNERS } from "./partners";

describe("partners", () => {
	it("has no duplicate names", () => {
		const names = PARTNERS.map((partner) => partner.name.toLowerCase());
		expect(new Set(names).size).toBe(names.length);
	});

	it.each(PARTNERS)("$name has a name, an https link and a logo", (partner) => {
		expect(partner.name.trim()).not.toBe("");
		expect(new URL(partner.url).protocol).toBe("https:");
		expect(partner.logo).toBeTruthy();
	});
});
