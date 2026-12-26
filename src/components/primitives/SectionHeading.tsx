import type { ReactNode } from "react";

/** The title of a page section, with an optional intro and action. */
export default function SectionHeading({
	title,
	description,
	action,
	tone = "light",
}: {
	title: ReactNode;
	description?: ReactNode;
	action?: ReactNode;
	tone?: "light" | "dark";
}) {
	const dark = tone === "dark";
	return (
		<div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
			<div className="flex max-w-3xl flex-col gap-4">
				<h2
					className={`type-heading ${dark ? "text-white" : "text-dirt-color"}`}
				>
					{title}
				</h2>
				{description && (
					<p
						className={`type-lead max-w-2xl ${dark ? "text-white/85" : "text-text-primary"}`}
					>
						{description}
					</p>
				)}
			</div>
			{action && <div className="shrink-0">{action}</div>}
		</div>
	);
}
