import EventRow from "@/components/events/EventRow";
import OSSButton from "@/components/primitives/OSSButton";
import Section from "@/components/primitives/Section";
import { EVENTS_DATA } from "@/data/events";
import { hasEventEnded, nextOrLatestEvent } from "@/lib/events";

/** The next event, or the last one when nothing is planned. */
export default function LatestEvent() {
	const event = nextOrLatestEvent(EVENTS_DATA);
	if (!event) return null;
	const past = hasEventEnded(event);

	return (
		<Section
			title={past ? "Our Last Event" : "Next Event"}
			description={
				past
					? "Join us on Discord or WhatsApp to hear about the next one."
					: "Open to everyone, whatever your level."
			}
			action={
				<OSSButton to="/events" variant="outline" icon={false}>
					All Events
				</OSSButton>
			}
		>
			<EventRow event={event} />
		</Section>
	);
}
