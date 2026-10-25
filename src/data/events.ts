// Events come from the OSSAfrica API (ossafrica-website-api). `pnpm events:sync`
// saves the published events to events.json at build time, so event pages and
// their share images can be generated ahead of time. The saved file is the
// fallback when the API can't be reached.
import snapshot from "./events.json" with { type: "json" };

export type EventStatus = "Upcoming" | "Ongoing" | "Past";

/** An event as the API returns it (`data[].attributes`). */
export interface ApiEvent {
	slug: string;
	title: string;
	starts_at: string;
	ends_at: string;
	timezone: string;
	venue: { label: string; map_url: string | null };
	image: string;
	image_alt: string;
	description: string;
	agenda: { time: string; title: string }[];
	registration_url: string | null;
}

export interface EventsSnapshot {
	generatedAt: string;
	data: { id: string; attributes: ApiEvent }[];
}

export interface Event {
	id: string;
	slug: string;
	title: string;
	/** "Mar 27, 2026", in the event's time zone. */
	date: string;
	/** "08:00 PM GMT", in the event's time zone. */
	time: string;
	starts_at: string;
	/** ISO timestamp; registration closes at this instant. */
	ends_at: string;
	venue: string;
	map_url?: string;
	image: string;
	image_alt: string;
	/** Markdown. */
	description: string;
	agenda: { time: string; title: string }[];
	registration_link?: string;
}

/** "20:40" → "08:40 PM". */
function twelveHour(time: string): string {
	const [hours, minutes] = time.split(":").map(Number);
	const suffix = hours < 12 ? "AM" : "PM";
	const h = hours % 12 || 12;
	return `${String(h).padStart(2, "0")}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

export function toEvent(id: string, api: ApiEvent): Event {
	const starts = new Date(api.starts_at);
	const format = (options: Intl.DateTimeFormatOptions) =>
		new Intl.DateTimeFormat("en-US", {
			timeZone: api.timezone,
			...options,
		}).format(starts);
	return {
		id,
		slug: api.slug,
		title: api.title,
		date: format({ month: "short", day: "numeric", year: "numeric" }),
		time: format({ hour: "2-digit", minute: "2-digit", timeZoneName: "short" }),
		starts_at: api.starts_at,
		ends_at: api.ends_at,
		venue: api.venue.label,
		map_url: api.venue.map_url ?? undefined,
		image: api.image,
		image_alt: api.image_alt || api.title,
		description: api.description,
		agenda: api.agenda.map((item) => ({
			time: twelveHour(item.time),
			title: item.title,
		})),
		registration_link: api.registration_url ?? undefined,
	};
}

/** Newest first, as the API orders them. */
export const EVENTS_DATA: Event[] = (snapshot as EventsSnapshot).data.map(
	(item) => toEvent(item.id, item.attributes),
);
