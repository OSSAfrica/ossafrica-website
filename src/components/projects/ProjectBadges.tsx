import { ExternalLink } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const STATUSES: Record<string, { label: string; className: string }> = {
	active: { label: "Active", className: "bg-green-100 text-green-800" },
	seeking_contributors: {
		label: "Seeking Contributors",
		className: "bg-yellow-100 text-yellow-800",
	},
	completed: { label: "Completed", className: "bg-blue-100 text-blue-800" },
	archived: { label: "Archived", className: "bg-gray-100 text-gray-700" },
};

/** A small label, used for tags, statuses and "External". */
export function Badge({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	return (
		<span
			className={cn(
				"inline-flex items-center gap-1.5 bg-primary-soft px-3 py-1 font-ibm-plex-mono text-sm text-primary-strong",
				className,
			)}
		>
			{children}
		</span>
	);
}

export function ExternalBadge() {
	return (
		<Badge>
			<ExternalLink size={14} />
			External
		</Badge>
	);
}

export function StatusBadge({ status }: { status: string }) {
	const known = STATUSES[status];
	return <Badge className={known?.className}>{known?.label ?? status}</Badge>;
}
