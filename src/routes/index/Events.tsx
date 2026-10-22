import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import Container from "@/components/primitives/Container";
import OSSButton from "@/components/primitives/OSSButton";
import { EVENTS_DATA, type Event, type EventStatus } from "@/data/events";
import { hasEventEnded } from "@/lib/events";
import { cn } from "@/lib/utils";

export { EVENTS_DATA, type Event, type EventStatus } from "@/data/events";

export const getStatusColor = (status: EventStatus) => {
  switch (status) {
    case "Upcoming":
      return "bg-primary";
    case "Ongoing":
      return "bg-error-500";
    case "Past":
      return "bg-black";
    default:
      return "bg-stone-500";
  }
};

export function EventCard(
  {
    event,
    className,
  }: {
    event: Event;
    className?: string;
  }) {
  const status = hasEventEnded(event) ? "Past" : event.status;
  return (
    <Link
      to="/events/$slug"
      params={{ slug: event.slug }}
      className={cn(
        "relative group overflow-hidden border border-white/5 min-h-87.5 md:min-h-100 block",
        className,
      )}
    >
      <img
        src={event.image}
        alt={event.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/40 to-transparent"/>
      <div
        className="absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-black/70 to-transparent pointer-events-none"/>

      {/* Top Details */}
      <div
        className="absolute top-5 left-5 right-5 md:top-6 md:left-6 md:right-6 flex justify-between items-start z-20">
				<span
          className={cn(
            "px-3 py-1 text-xs font-bold uppercase tracking-widest text-white font-ibm-plex-mono flex items-center gap-2",
            getStatusColor(status),
          )}
        >
					{status === "Ongoing" && (
            <span className="relative flex h-2 w-2 mr-1">
							<span
                className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-500 opacity-75"/>
							<span className="relative inline-flex rounded-full h-2 w-2 bg-success-500"/>
						</span>
          )}
          {status}
				</span>
        <div className="text-white text-right">
          <p className="font-ibm-plex-mono text-base md:text-lg leading-none font-bold">
            {event.date}
          </p>
          <p
            className="font-inter text-xs md:text-sm opacity-70 mt-1.5 uppercase tracking-wider font-medium">
            {event.time}
          </p>
        </div>
      </div>

      {/* Bottom Content */}
      <div className="absolute bottom-5 left-5 right-5 md:bottom-6 md:left-6 md:right-6 z-20">
        <div className="flex items-center gap-1.5 text-white/80 text-xs md:text-sm mb-2 font-inter">
          <MapPin size={16} className="text-primary"/>
          <span className="font-medium">{event.venue}</span>
        </div>
        <h3
          className="text-white font-ibm-plex-mono text-lg md:text-xl font-bold leading-tight mb-5 md:mb-6">
          {event.title}
        </h3>
        <span
          className="inline-flex items-center gap-2 font-ibm-plex-mono font-bold text-sm bg-white text-dirt-color px-5 py-2.5 hover:bg-dirt-color hover:text-white transition-colors">
					VIEW EVENT
				</span>
      </div>
    </Link>
  );
}

export default function Events() {
  return (
    <section className="bg-secondary py-24 text-white overflow-hidden relative z-10">
      <div className="absolute inset-0 overflow-hidden -z-10 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-white/5 blur-[120px] -rotate-12 rounded-full"/>
      </div>

      <Container>
        <h2
          className="font-ibm-plex-mono bg-footer-ossafrica text-secondary px-3 py-1 inline-block mt-2 text-4xl md:text-5xl lg:text-6xl font-medium leading-tight">
          Events
        </h2>
        <div
          className="flex flex-col gap-2 items-start justify-between md:flex-row lg:items-center mt-5 mb-16">
          <p className="text-footer-ossafrica font-inter text-lg lg:text-xl md:max-w-[60%]">
            Ongoing and Upcoming Open Source & Security Events our community is
            building.
          </p>
          <OSSButton
            to="/events"
            className="text-secondary bg-white border-primary border px-4 py-2 hover:bg-secondary hover:text-white"
          >
            See More
          </OSSButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {EVENTS_DATA.map((event) => (
            <EventCard key={event.id} event={event} className="col-span-1"/>
          ))}
        </div>
      </Container>
    </section>
  );
}
