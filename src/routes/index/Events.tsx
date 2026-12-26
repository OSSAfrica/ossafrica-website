import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import Container from "@/components/primitives/Container";
import Highlight from "@/components/primitives/Highlight";
import OSSButton from "@/components/primitives/OSSButton";
import SectionHeading from "@/components/primitives/SectionHeading";
import { EVENTS_DATA, type Event, type EventStatus } from "@/data/events";
import { eventStatus } from "@/lib/events";
import { cn } from "@/lib/utils";

export { EVENTS_DATA, type Event, type EventStatus } from "@/data/events";

const STATUS_COLORS: Record<EventStatus, string> = {
	Upcoming: "bg-primary-strong",
	Ongoing: "bg-red-700",
	Past: "bg-stone-700",
};

export function EventStatusBadge({ status }: { status: EventStatus }) {
	return (
		<span
			className={cn(
				"inline-flex w-fit items-center gap-2 px-3 py-1 font-ibm-plex-mono text-sm font-bold text-white",
				STATUS_COLORS[status],
			)}
		>
			{status === "Ongoing" && (
				<span className="relative flex size-2">
					<span className="absolute inline-flex size-full animate-ping rounded-full bg-success-500 opacity-75" />
					<span className="relative inline-flex size-2 rounded-full bg-success-500" />
				</span>
			)}
			{status}
		</span>
	);
}

export function EventCard({ event }: { event: Event }) {
	return (
		<Link
			to="/events/$slug"
			params={{ slug: event.slug }}
			className="card-art group flex h-full flex-col bg-white transition-shadow duration-300 hover:shadow-xl"
		>
			{/* Posters carry their own text, so nothing is placed on top of them. */}
			<div className="aspect-4/3 overflow-hidden">
				<img
					src={event.image}
					alt={event.image_alt}
					className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
				/>
			</div>
			<div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
				<EventStatusBadge status={eventStatus(event)} />
				<h3 className="type-card text-dirt-color">{event.title}</h3>
				<div className="type-small flex flex-1 flex-col gap-2 text-text-primary">
					<p className="flex items-center gap-2">
						<Calendar
							size={16}
							className="shrink-0 text-primary"
							aria-hidden="true"
						/>
						{event.date}, {event.time}
					</p>
					<p className="flex items-center gap-2">
						<MapPin
							size={16}
							className="shrink-0 text-primary"
							aria-hidden="true"
						/>
						{event.venue}
					</p>
				</div>
				<span className="inline-flex items-center gap-2 font-ibm-plex-mono text-sm font-bold text-primary-strong group-hover:underline">
					View Event
					<ArrowUpRight size={16} />
				</span>
			</div>
		</Link>
	);
}

export function EventGrid() {
	return (
		<div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
			{EVENTS_DATA.map((event) => (
				<EventCard key={event.id} event={event} />
			))}
		</div>
	);
}

export default function Events() {
	return (
		<section className="section relative z-10 overflow-hidden bg-secondary text-white">
			<Container>
				<SectionHeading
					tone="dark"
					title={<Highlight tone="dark">Events</Highlight>}
					description="Ongoing and upcoming open source and security events our community is building."
					action={
						<OSSButton to="/events" variant="light">
							See More
						</OSSButton>
					}
				/>
				<EventGrid />
			</Container>
		</section>
	);
}
