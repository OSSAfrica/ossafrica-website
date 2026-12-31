import type { EventStatus } from "@/data/events";
import { cn } from "@/lib/utils";

const STATUS_COLORS: Record<EventStatus, string> = {
	Upcoming: "bg-primary-strong",
	Ongoing: "bg-red-700",
	Past: "bg-stone-700",
};

export default function EventStatusBadge({ status }: { status: EventStatus }) {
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
