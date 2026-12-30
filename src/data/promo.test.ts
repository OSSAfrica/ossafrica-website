import { describe, expect, it } from "vitest";
import { currentPromo } from "./promo";

describe("home page video", () => {
	it("changes from the New Year video to the usual one on 15 January 2027", () => {
		const before = currentPromo(Date.UTC(2027, 0, 14, 23, 59));
		const after = currentPromo(Date.UTC(2027, 0, 15));
		expect(before.src).toContain("new-year-2027");
		expect(after.src).toContain("ossafrica-promo");
		expect(after.poster).toContain("ossafrica-promo-poster");
	});
});
