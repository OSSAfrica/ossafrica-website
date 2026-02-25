import Container from "@/components/primitives/Container";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import eventThumb1 from "@/assets/community/images/image-1.jpg";
import eventThumb2 from "@/assets/community/images/image-2.jpg";
import eventThumb3 from "@/assets/community/images/image-3.jpg";

type EventStatus = "Upcoming" | "Ongoing" | "Past";

interface Event {
	id: string;
	title: string;
	date: string;
	time: string;
	venue: string;
	status: EventStatus;
	image: string;
}

const EVENTS_DATA: Event[] = [
	{
		id: "1",
		title: "Open Source Foundation Conference",
		date: "Mar 15, 2026",
		time: "10:00 AM WAT",
		venue: "Kigali Convention Centre, Rwanda",
		status: "Upcoming",
		image: eventThumb1,
	},
	{
		id: "2",
		title: "Security Africa Meetup 2026",
		date: "Jan 22, 2026",
		time: "2:00 PM WAT",
		venue: "Lagos Tech Hub, Nigeria",
		status: "Ongoing",
		image: eventThumb2,
	},
	{
		id: "3",
		title: "African Open Source Summit",
		date: "Dec 10, 2025",
		time: "9:00 AM WAT",
		venue: "Museum of Science, Nairobi",
		status: "Past",
		image: eventThumb3,
	},
	{
		id: "4",
		title: "Cyber Security Workshop",
		date: "Apr 05, 2026",
		time: "11:30 AM WAT",
		venue: "Cape Town Innovation Lab, SA",
		status: "Upcoming",
		image: eventThumb1,
	},
];

const getStatusColor = (status: EventStatus) => {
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

function EventCard({ event, className }: { event: Event; className?: string }) {
	return (
		<div className={cn("relative group overflow-hidden border border-white/5 min-h-[350px] md:min-h-[400px]", className)}>
			<img
				src={event.image}
				alt={event.title}
				className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
			/>
			<div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/40 to-transparent" />
			<div className="absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-black/70 to-transparent pointer-events-none" />

			{/* Top Details (Status & Date) */}
			<div className="absolute top-5 left-5 right-5 md:top-6 md:left-6 md:right-6 flex justify-between items-start z-20">
				<div className="flex items-center gap-2">
					<span
						className={cn(
							"px-3 py-1 text-xs font-bold uppercase tracking-widest text-white font-ibm-plex-mono flex items-center gap-2",
							getStatusColor(event.status),
						)}
					>
						{event.status === "Ongoing" && (
							<span className="relative flex h-2 w-2 mr-1">
								<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-500 opacity-75" />
								<span className="relative inline-flex rounded-full h-2 w-2 bg-success-500" />
							</span>
						)}
						{event.status}
					</span>
				</div>
				<div className="text-white text-right">
					<p className="font-ibm-plex-mono text-base md:text-lg leading-none font-bold">
						{event.date}
					</p>
					<p className="font-inter text-xs md:text-sm opacity-70 mt-1.5 uppercase tracking-wider font-medium">
						{event.time}
					</p>
				</div>
			</div>

			{/* Bottom Content */}
			<div className="absolute bottom-5 left-5 right-5 md:bottom-6 md:left-6 md:right-6 z-20">
				<div className="flex items-center gap-1.5 text-white/80 text-xs md:text-sm mb-2 font-inter">
					<MapPin size={16} className="text-primary" />
					<span className="font-medium">{event.venue}</span>
				</div>
				<h3 className="text-white font-ibm-plex-mono text-lg md:text-xl font-bold leading-tight mb-5 md:mb-6">
					{event.title}
				</h3>
				<Link
					to="/"
					className="bg-white text-dirt-color px-5 py-2.5 text-sm font-bold font-ibm-plex-mono flex items-center gap-2 hover:bg-dirt-color hover:text-white transition-all duration-300 rounded-none w-fit"
				>
					VIEW EVENT <ArrowUpRight size={18} />
				</Link>
			</div>
		</div>
	);
}

export default function Events() {
	return (
		<section className="bg-secondary py-24 text-white overflow-hidden shadow-2xl relative z-10">
			{/* Diagonal Decoration */}
			<div className="absolute inset-0 overflow-hidden -z-10 pointer-events-none">
				<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-white/5 blur-[120px] -rotate-12 rounded-full" />
			</div>

			<Container>
				<h2 className="font-ibm-plex-mono bg-footer-ossafrica text-secondary px-3 py-1 inline-block mt-2 text-5xl md:text-6xl font-medium leading-tight">
					Events
				</h2>
				<div className="flex flex-col gap-2 items-start justify-between md:flex-row lg:items-center mt-5 mb-16">
					<p className="text-footer-ossafrica font-inter text-lg md:max-w-[60%]">
						Ongoing and Upcoming Open Source & Security Events our community is
						building.
					</p>
					<Link
						to={"/"}
						className="text-secondary bg-white font-bold font-ibm-plex-mono border-primary border px-4 py-2 flex items-center gap-2 hover:bg-secondary hover:text-white transition-colors"
					>
						See More
						<ArrowUpRight size={20} />
					</Link>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
					{EVENTS_DATA.map((event) => (
						<EventCard
							key={event.id}
							event={event}
							className="col-span-1"
						/>
					))}
				</div>
			</Container>
		</section>
	);
}
