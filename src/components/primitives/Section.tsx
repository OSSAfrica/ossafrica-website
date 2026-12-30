import type { ReactNode } from "react";
import Container from "@/components/primitives/Container";
import { cn } from "@/lib/utils";

/**
 * A page section: its title and intro on the left, its content on the right.
 * On small screens the content goes below.
 */
export default function Section({
	id,
	title,
	description,
	action,
	tone = "light",
	children,
}: {
	/** For links that open the page at this section. */
	id?: string;
	title: string;
	description?: string;
	/** A button under the intro. */
	action?: ReactNode;
	/** "dark" is the maroon one. Use it at most once on a page. */
	tone?: "light" | "dark";
	children: ReactNode;
}) {
	const dark = tone === "dark";
	return (
		<section
			id={id}
			className={cn("section scroll-mt-20", dark && "bg-secondary text-white")}
		>
			<Container className="grid gap-x-6 gap-y-10 lg:grid-cols-12">
				<div className="flex flex-col items-start gap-4 lg:sticky lg:top-28 lg:col-span-4 lg:self-start lg:pr-10">
					<h2 className={cn("type-heading", !dark && "text-dirt-color")}>
						{title}
					</h2>
					{description && (
						<p
							className={cn(
								"type-body max-w-xl",
								dark ? "text-white/85" : "text-text-primary",
							)}
						>
							{description}
						</p>
					)}
					{action && <div className="mt-2">{action}</div>}
				</div>
				<div className="lg:col-span-8">{children}</div>
			</Container>
		</section>
	);
}
