import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import eventThumb1 from "@/assets/community/images/image-1.jpg";
import eventThumb2 from "@/assets/community/images/image-2.jpg";
import eventThumb3 from "@/assets/community/images/image-3.jpg";
import Container from "@/components/primitives/Container";
import OSSButton from "@/components/primitives/OSSButton";
import { cn } from "@/lib/utils";

export type EventStatus = "Upcoming" | "Ongoing" | "Past";

export interface Event {
  id: string;
  slug: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  status: EventStatus;
  image: string;
  description?: string;
  agenda?: { time: string; title: string }[];
}

export const EVENTS_DATA: Event[] = [
  {
    id: "1",
    slug: "open-source-foundation-conference-2026",
    title: "Open Source Foundation Conference",
    date: "Mar 15, 2026",
    time: "10:00 AM WAT",
    venue: "Kigali Convention Centre, Rwanda",
    status: "Upcoming",
    image: eventThumb1,
    description:
      "A flagship gathering of open source contributors, maintainers, and advocates from across Africa. Expect keynotes, workshops, and deep-dive sessions on building sustainable open source projects.",
    agenda: [
      { time: "9:00 AM", title: "Registration & Networking" },
      {
        time: "10:00 AM",
        title: "Opening Keynote: The State of Open Source in Africa",
      },
      {
        time: "11:30 AM",
        title: "Workshop: Contributing to Global OSS Projects",
      },
      { time: "2:00 PM", title: "Panel: Funding & Sustaining Open Source" },
      { time: "4:00 PM", title: "Lightning Talks" },
      { time: "5:30 PM", title: "Closing & Networking" },
    ],
  },
  {
    id: "2",
    slug: "security-africa-meetup-2026",
    title: "Security Africa Meetup 2026",
    date: "Jan 22, 2026",
    time: "2:00 PM WAT",
    venue: "Lagos Tech Hub, Nigeria",
    status: "Ongoing",
    image: eventThumb2,
    description:
      "A hands-on security meetup bringing together InfoSec professionals, ethical hackers, and developers to share knowledge on the latest threats and defences relevant to African infrastructure.",
    agenda: [
      { time: "2:00 PM", title: "Welcome & Introductions" },
      { time: "2:30 PM", title: "Talk: Mobile Money API Security" },
      { time: "3:30 PM", title: "CTF Challenge Kickoff" },
      { time: "5:00 PM", title: "CTF Debrief & Awards" },
      { time: "5:30 PM", title: "Open Networking" },
    ],
  },
  {
    id: "3",
    slug: "african-open-source-summit-2025",
    title: "African Open Source Summit",
    date: "Dec 10, 2025",
    time: "9:00 AM WAT",
    venue: "Museum of Science, Nairobi",
    status: "Past",
    image: eventThumb3,
    description:
      "The annual OSSAfrica summit bringing together the continent's brightest open source minds for a full day of talks, workshops, and community building.",
    agenda: [
      { time: "9:00 AM", title: "Opening Ceremony" },
      { time: "10:00 AM", title: "Keynote: Open Source as Infrastructure" },
      { time: "12:00 PM", title: "Lunch & Networking" },
      { time: "1:30 PM", title: "Breakout Sessions" },
      { time: "4:00 PM", title: "Community Awards" },
      { time: "5:00 PM", title: "Closing Remarks" },
    ],
  },
  {
    id: "4",
    slug: "cyber-security-workshop-2026",
    title: "Cyber Security Workshop",
    date: "Apr 05, 2026",
    time: "11:30 AM WAT",
    venue: "Cape Town Innovation Lab, SA",
    status: "Upcoming",
    image: eventThumb1,
    description:
      "A practical, beginner-friendly workshop covering the fundamentals of cybersecurity — from secure coding practices to penetration testing basics.",
  },
];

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

export function EventCard({
                            event,
                            className,
                          }: {
  event: Event;
  className?: string;
}) {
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
            getStatusColor(event.status),
          )}
        >
					{event.status === "Ongoing" && (
            <span className="relative flex h-2 w-2 mr-1">
							<span
                className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-500 opacity-75"/>
							<span className="relative inline-flex rounded-full h-2 w-2 bg-success-500"/>
						</span>
          )}
          {event.status}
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
