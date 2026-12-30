import AdinkraImage from "@/components/primitives/AdinkraImage";
import AdinkraLabel from "@/components/primitives/AdinkraLabel";
import Container from "@/components/primitives/Container";
import { ADINKRA } from "@/data/adinkra";

const AREAS = [
	{
		title: "Security",
		line: "Secure coding and penetration testing for the next generation.",
		symbol: ADINKRA.eban,
	},
	{
		title: "Open source",
		line: "Support for open tools that solve problems across Africa.",
		symbol: ADINKRA.helpMe,
	},
	{
		title: "Learning",
		line: "Workshops, hackathons and mentorship for African developers.",
		symbol: ADINKRA.learn,
	},
	{
		title: "Community",
		line: "Connecting tech communities across the continent.",
		symbol: ADINKRA.chain,
	},
];

export default function WhatWeDo() {
	return (
		<section className="section">
			<Container>
				<h2 className="type-heading max-w-4xl text-dirt-color">
					A pan-African community for open source and security.
				</h2>
				<ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
					{AREAS.map(({ title, line, symbol }, index) => (
						<li
							key={title}
							className="grid grid-cols-[4rem_1fr] content-start gap-x-5 lg:grid-cols-[7rem_1fr] lg:gap-x-4"
						>
							<div className="row-span-3 size-16 lg:row-span-1 lg:size-28">
								<AdinkraImage symbol={symbol} delay={index * 150} />
							</div>
							<h3 className="type-card text-dirt-color lg:col-span-2 lg:mt-6">
								{title}
							</h3>
							<p className="type-body mt-1 max-w-64 text-text-primary lg:col-span-2">
								{line}
							</p>
							{/* Beside the symbol when there is room, else under the text. */}
							<div className="mt-3 lg:col-start-2 lg:row-start-1 lg:mt-0 lg:self-center">
								<AdinkraLabel symbol={symbol} short />
							</div>
						</li>
					))}
				</ul>
				<p className="type-small mt-10 text-text-primary">
					These are Adinkra symbols, from the Akan people of Ghana and Côte
					d'Ivoire. Source:{" "}
					<a
						href="https://www.adinkrasymbols.org/"
						target="_blank"
						rel="noopener noreferrer"
						className="text-primary-strong underline underline-offset-4 hover:text-dirt-color"
					>
						Adinkra Symbols &amp; Meanings
					</a>
					.
				</p>
			</Container>
		</section>
	);
}
