import { Link } from "@tanstack/react-router";
import type { Event } from "@/data/events";
import { eventStatus } from "@/lib/events";
import EventStatusBadge from "./EventStatusBadge";

/** An event: its whole poster, then when, where and what. */
export default function EventRow({ event }: { event: Event }) {
	const status = eventStatus(event);
	return (
		<Link
			to="/events/$slug"
			params={{ slug: event.slug }}
			className="group grid items-start gap-6 md:grid-cols-2"
		>
			<img
				src={event.image}
				alt={event.image_alt}
				className="w-full border border-input"
			/>
			<div className="flex flex-col items-start gap-2">
				{status === "Ongoing" && <EventStatusBadge status={status} />}
				<p className="type-small text-text-primary">
					{event.date}, {event.time} · {event.venue}
				</p>
				<h3 className="type-subheading text-dirt-color group-hover:text-primary-strong">
					{event.title}
				</h3>
			</div>
		</Link>
	);
}
