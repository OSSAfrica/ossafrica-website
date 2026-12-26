import type { ReactNode } from "react";

/** The filled block behind a word in a title. Use tone "dark" on dark sections. */
export default function Highlight({
	children,
	tone = "light",
}: {
	children: ReactNode;
	tone?: "light" | "dark";
}) {
	return (
		<span
			className={`inline-block px-3 py-0.5 ${
				tone === "dark"
					? "bg-footer-ossafrica text-secondary"
					: "bg-dirt-color text-white"
			}`}
		>
			{children}
		</span>
	);
}
