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

/** The soonest event that hasn't ended, or the most recent one if all have. */
export function nextOrLatestEvent<T extends Timed>(
	events: T[],
	now = Date.now(),
): T | undefined {
	const { coming, past } = splitEvents(events, now);
	return coming[0] ?? past[0];
}

/** Events still to come or on now, soonest first, and past ones, latest first. */
export function splitEvents<T extends Timed>(events: T[], now = Date.now()) {
	const byStart = [...events].sort(
		(a, b) => Date.parse(a.starts_at) - Date.parse(b.starts_at),
	);
	return {
		coming: byStart.filter((event) => !hasEventEnded(event, now)),
		past: byStart.filter((event) => hasEventEnded(event, now)).reverse(),
	};
}
