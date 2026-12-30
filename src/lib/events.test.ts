import { describe, expect, it } from "vitest";
import { type ApiEvent, toEvent } from "@/data/events";
import {
	eventStatus,
	hasEventEnded,
	nextOrLatestEvent,
	splitEvents,
} from "./events";

const at = (iso: string) => Date.parse(iso);

describe("event status", () => {
	const event = {
		starts_at: "2026-10-21T19:00:00Z",
		ends_at: "2026-10-21T21:00:00Z",
	};

	it("is upcoming, then ongoing, then past", () => {
		expect(eventStatus(event, at("2026-10-21T18:59:59Z"))).toBe("Upcoming");
		expect(eventStatus(event, at(event.starts_at))).toBe("Ongoing");
		expect(eventStatus(event, at(event.ends_at))).toBe("Past");
	});

	it("closes registration exactly at the end", () => {
		expect(hasEventEnded(event, at("2026-10-21T20:59:59Z"))).toBe(false);
		expect(hasEventEnded(event, at(event.ends_at))).toBe(true);
	});

	it("compares instants, not the visitor's local time", () => {
		const offset = { ...event, ends_at: "2026-10-21T23:00:00+02:00" };
		expect(hasEventEnded(offset, at("2026-10-21T21:00:00Z"))).toBe(true);
	});
});

describe("toEvent", () => {
	const api: ApiEvent = {
		slug: "meetup",
		title: "Meetup",
		starts_at: "2026-03-27T19:00:00.000Z",
		ends_at: "2026-03-27T21:00:00.000Z",
		timezone: "Africa/Lagos",
		venue: { label: "Landmark Centre, Lagos, Nigeria", map_url: null },
		image: "https://res.cloudinary.com/x/image/upload/v1/media/events/images/m",
		image_alt: "",
		description: "Hello **world**",
		agenda: [
			{ time: "20:00", title: "Opening" },
			{ time: "09:05", title: "Breakfast" },
		],
		registration_url: null,
	};

	it("formats dates and agenda times in the event's time zone", () => {
		const event = toEvent("7", api);
		expect(event.date).toBe("Mar 27, 2026");
		expect(event.time).toBe("08:00 PM GMT+1");
		expect(event.agenda.map((item) => item.time)).toEqual([
			"08:00 PM",
			"09:05 AM",
		]);
	});

	it("falls back to the title for alt text and drops empty links", () => {
		const event = toEvent("7", api);
		expect(event.image_alt).toBe("Meetup");
		expect(event.registration_link).toBeUndefined();
		expect(event.map_url).toBeUndefined();
	});
});

describe("the event on the home page", () => {
	const event = (starts_at: string, ends_at: string) => ({
		starts_at,
		ends_at,
	});
	const march = event("2026-03-27T20:00:00Z", "2026-03-27T21:00:00Z");
	const june = event("2026-06-01T20:00:00Z", "2026-06-01T21:00:00Z");
	const july = event("2026-07-01T20:00:00Z", "2026-07-01T21:00:00Z");

	it("is the soonest one that hasn't ended", () => {
		const events = [july, march, june];
		expect(nextOrLatestEvent(events, at("2026-05-01T00:00:00Z"))).toBe(june);
		expect(nextOrLatestEvent(events, at("2026-06-01T20:30:00Z"))).toBe(june);
	});

	it("is the most recent one when all have ended", () => {
		const events = [july, march, june];
		expect(nextOrLatestEvent(events, at("2027-01-01T00:00:00Z"))).toBe(july);
		expect(nextOrLatestEvent([])).toBeUndefined();
	});

	it("splits into coming, soonest first, and past, latest first", () => {
		const { coming, past } = splitEvents(
			[july, march, june],
			at("2026-06-01T20:30:00Z"),
		);
		expect(coming).toEqual([june, july]);
		expect(past).toEqual([march]);
		const later = splitEvents([march, july, june], at("2027-01-01T00:00:00Z"));
		expect(later.past).toEqual([july, june, march]);
	});
});
