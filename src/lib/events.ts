import type { EventStatus } from "@/data/events";

type Timed = { starts_at: string; ends_at: string };

/** Registration closes when the event ends. */
export function hasEventEnded(
	event: Pick<Timed, "ends_at">,
	now = Date.now(),
): boolean {
	return Date.parse(event.ends_at) <= now;
}

/** Worked out in the browser, so it stays right between website builds. */
export function eventStatus(event: Timed, now = Date.now()): EventStatus {
	if (hasEventEnded(event, now)) return "Past";
	return Date.parse(event.starts_at) <= now ? "Ongoing" : "Upcoming";
}
