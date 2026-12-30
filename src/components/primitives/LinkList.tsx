import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Item = { title: string; description: string } & (
	| { to: string; href?: never }
	| { href: string; to?: never }
);

/** A list of places to go, each with a title and a line about it. */
export default function LinkList({
	items,
	tone = "light",
}: {
	items: Item[];
	tone?: "light" | "dark";
}) {
	const dark = tone === "dark";
	const rowClass =
		"group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-8";

	return (
		<ul>
			{items.map((item) => {
				const Arrow = item.href ? ArrowUpRight : ArrowRight;
				const content = (
					<>
						<h3
							className={cn(
								"type-subheading transition-colors",
								dark
									? "group-hover:text-(--primary-200)"
									: "text-dirt-color group-hover:text-primary-strong",
							)}
						>
							{item.title}
						</h3>
						<p
							className={cn(
								"type-body col-start-1",
								dark ? "text-white/85" : "text-text-primary",
							)}
						>
							{item.description}
						</p>
						<Arrow
							size={28}
							aria-hidden="true"
							className={cn(
								"col-start-2 row-span-2 row-start-1 transition-transform duration-200 group-hover:translate-x-1",
								dark ? "text-primary" : "text-primary-strong",
							)}
						/>
					</>
				);
				return (
					<li
						key={item.title}
						className={cn(
							"border-t last:border-b",
							dark ? "border-white/25" : "border-input",
						)}
					>
						{item.href ? (
							<a
								href={item.href}
								target="_blank"
								rel="noopener noreferrer"
								className={rowClass}
							>
								{content}
							</a>
						) : (
							<Link to={item.to} className={rowClass}>
								{content}
							</Link>
						)}
					</li>
				);
			})}
		</ul>
	);
}
