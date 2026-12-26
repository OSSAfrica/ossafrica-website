import { type ReactNode, useEffect, useRef, useState } from "react";

export interface PageSection {
	/** The id of the section's heading or wrapper. */
	id: string;
	label: string;
}

// How far down the screen a section must reach to count as the one being read.
const READING_LINE = 140;

function currentSection(sections: PageSection[]) {
	const page = document.documentElement;
	const atEnd =
		window.scrollY > 0 &&
		window.innerHeight + window.scrollY >= page.scrollHeight - 2;
	if (atEnd) return sections.at(-1)?.id;
	let current = sections[0]?.id;
	for (const { id } of sections) {
		const top = document.getElementById(id)?.getBoundingClientRect().top;
		if (top !== undefined && top <= READING_LINE) current = id;
	}
	return current;
}

/** The sidebar list of a long page. A box slides to the section being read. */
export default function TableOfContents({
	sections,
	children,
}: {
	sections: PageSection[];
	children?: ReactNode;
}) {
	const list = useRef<HTMLUListElement>(null);
	const [active, setActive] = useState<string | undefined>(sections[0]?.id);
	const [box, setBox] = useState({ top: 0, height: 0 });

	useEffect(() => {
		let frame = 0;
		const update = () => {
			frame = 0;
			setActive(currentSection(sections));
		};
		const schedule = () => {
			if (!frame) frame = requestAnimationFrame(update);
		};
		update();
		window.addEventListener("scroll", schedule, { passive: true });
		window.addEventListener("resize", schedule);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", schedule);
			window.removeEventListener("resize", schedule);
		};
	}, [sections]);

	useEffect(() => {
		const items = list.current;
		if (!items || !active) return;
		const measure = () => {
			const item = items.querySelector("[aria-current]")?.parentElement;
			if (item) setBox({ top: item.offsetTop, height: item.offsetHeight });
		};
		measure();
		// Labels can wrap differently once the fonts load.
		const observer = new ResizeObserver(measure);
		observer.observe(items);
		return () => observer.disconnect();
	}, [active]);

	return (
		<nav
			aria-label="On this page"
			className="sticky top-24 hidden w-64 shrink-0 self-start lg:block"
		>
			<p className="type-card mb-4 text-dirt-color">On this page</p>
			<ul ref={list} className="relative border-l-2 border-border">
				<li
					aria-hidden="true"
					className="absolute inset-x-0 top-0 bg-dirt-color transition-[transform,height] duration-300 ease-out motion-reduce:transition-none"
					style={{ height: box.height, transform: `translateY(${box.top}px)` }}
				/>
				{sections.map(({ id, label }) => (
					<li key={id}>
						<a
							href={`#${id}`}
							aria-current={id === active ? "location" : undefined}
							className={`relative block px-3 py-1.5 font-inter text-sm transition-colors duration-300 motion-reduce:transition-none ${
								id === active
									? "text-white"
									: "text-text-primary hover:text-primary-strong"
							}`}
						>
							{label}
						</a>
					</li>
				))}
			</ul>
			{children}
		</nav>
	);
}
