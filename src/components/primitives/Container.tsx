import { cn } from "@/lib/utils";

/** Sets the page width and side margins. Sections must not add their own. */
export default function Container({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<div
			className={cn("mx-auto max-w-container-wide px-(--gutter)", className)}
		>
			{children}
		</div>
	);
}
