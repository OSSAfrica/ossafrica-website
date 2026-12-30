import { createFileRoute } from "@tanstack/react-router";
import EventRow from "@/components/events/EventRow";
import Highlight from "@/components/primitives/Highlight";
import Section from "@/components/primitives/Section";
import JoinButtons from "@/components/shared/JoinButtons";
import PageHeader from "@/components/shared/PageHeader";
import { ADINKRA } from "@/data/adinkra";
import { EVENTS_DATA, type Event } from "@/data/events";
import { splitEvents } from "@/lib/events";

export const Route = createFileRoute("/events/")({
	component: EventsPage,
});

function EventList({ events }: { events: Event[] }) {
	return (
		<ul className="flex flex-col gap-12">
			{events.map((event) => (
				<li key={event.id}>
					<EventRow event={event} />
				</li>
			))}
		</ul>
	);
}

function EventsPage() {
	const { coming, past } = splitEvents(EVENTS_DATA);

	return (
		<div>
			<PageHeader
				title={
					<>
						Community <Highlight>Events</Highlight>
					</>
				}
				description="Open source and security events our community is building across Africa."
				symbol={ADINKRA.hearts}
			/>

			<Section title="Upcoming">
				{coming.length > 0 ? (
					<EventList events={coming} />
				) : (
					<div className="flex flex-col items-start gap-6">
						<p className="type-subheading font-medium text-pretty text-dirt-color">
							There are no upcoming events right now. Join us on Discord or
							WhatsApp to hear about the next one.
						</p>
						<JoinButtons />
					</div>
				)}
			</Section>

			{past.length > 0 && (
				<div className="[&>.section]:pt-0">
					<Section title="Past Events">
						<EventList events={past} />
					</Section>
				</div>
			)}
		</div>
	);
}
