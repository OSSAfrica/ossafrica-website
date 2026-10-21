import { describe, expect, it } from "vitest";
import { hasEventEnded } from "./events";

describe("event registration cutoff", () => {
	const event = { status: "Upcoming", ends_at: "2026-10-21T21:00:00Z" };
	it("keeps registration available before the end", () => {
		expect(hasEventEnded(event, Date.parse("2026-10-21T20:59:59Z"))).toBe(
			false,
		);
	});
	it("closes registration at the end even if status was never updated", () => {
		expect(hasEventEnded(event, Date.parse(event.ends_at))).toBe(true);
		expect(
			hasEventEnded(
				{ ...event, status: "Ongoing" },
				Date.parse("2026-10-22T00:00:00Z"),
			),
		).toBe(true);
	});
	it("respects an explicitly past event", () => {
		expect(hasEventEnded({ ...event, status: "Past" }, 0)).toBe(true);
	});
	it("uses the event timezone rather than the visitor timezone", () => {
		expect(
			hasEventEnded(
				{ ...event, ends_at: "2026-10-21T23:00:00+02:00" },
				Date.parse("2026-10-21T21:00:00Z"),
			),
		).toBe(true);
	});
});
