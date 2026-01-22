import Container from "@/components/primitives/Container";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { FaCalendarDays, FaCodePullRequest } from "react-icons/fa6";
import { IoShieldSharp } from "react-icons/io5";
import { BsPeopleFill } from "react-icons/bs";

// 1. Define the Data Object
// We organize the cards into Rows to maintain the specific Flex layout
// (where some cards are wider than others using Tailwind's flex-2 or flex-3).
const ARCHITECTURE_DATA = [
	{
		id: "row-1",
		cards: [
			{
				id: "advocacy",
				Icon: FaCodePullRequest,
				title: "Open Source Advocacy",
				description:
					"Promoting transparency and collaboration. We support projects that solve critical infrastructure challenges across the continent using open technologies.",
				link: { text: "Read More", to: "/" },
				flexClass: "flex-1 xl:flex-2",
			},
			{
				id: "security",
				Icon: IoShieldSharp,
				title: "Security First",
				description:
					"Educating the next generation of InfoSec professionals. From penetration testing to secure coding practices.",
				flexClass: "flex-1",
			},
		],
	},
	{
		id: "row-2",
		cards: [
			{
				id: "community-hub",
				Icon: BsPeopleFill,
				title: "Community Hub",
				description:
					"A network of networks. Connecting disjointed tech communities into a cohesive force.",
				link: { text: "Read More", to: "/" },
				flexClass: "flex-1 xl:flex-2",
			},
			{
				id: "knowledge-exchange",
				Icon: FaCalendarDays,
				title: "Knowledge Exchange",
				description:
					"Workshops, hackathons, and mentorship programs designed to elevate the skill level of African developers.",
				link: { text: "See Our Events", to: "/" },
				flexClass: "flex-1 xl:flex-3",
			},
		],
	},
];

export default function CommunityArchitecture() {
	return (
		<section className="bg-secondary py-16 md:py-24 text-white overflow-hidden">
			<Container>
				{/* Header Section */}
				<div className="flex flex-col gap-6 mb-16 max-w-3xl">
					<h2 className="font-ibm-plex-mono text-5xl md:text-6xl font-medium leading-tight">
						Architecture of Our <br />
						<span className="bg-footer-ossafrica text-dirt-color px-3 py-1 inline-block mt-2">
							Community
						</span>
					</h2>
					<p className="font-inter text-lg opacity-80 leading-relaxed">
						We are building a decentralised hub where security researchers,
						developers, and open source enthusiasts converge to solve local
						problems with global standards.
					</p>
				</div>

				{/* Flex Grid Container */}
				<div className="flex flex-col gap-6">
					{/* We map through each row in our data */}
					{ARCHITECTURE_DATA.map((row) => (
						<div
							key={row.id}
							className="flex flex-col lg:flex-row gap-6 w-full"
						>
							{/* Then we map through each card within that row */}
							{row.cards.map((card) => {
								const { Icon, title, description, link, flexClass } = card;
								return (
									<div
										key={card.id}
										className={`bg-white p-6 md:p-10 lg:p-12 flex flex-col relative overflow-hidden group ${flexClass}`}
									>
										{/* Background Large Icon - using the absolute positioning and low opacity */}
										<Icon className="size-30 text-primary/10 absolute top-5 right-0 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6" />

										{/* Small Header Icon - wrapped in the border and semi-transparent background */}
										<div className="p-2 border-primary border inline-block mb-6 bg-primary/10 w-fit relative z-10">
											<Icon className="text-primary size-7" />
										</div>

										<h3 className="text-dirt-color font-ibm-plex-mono font-semibold text-lg md:text-xl lg:text-2xl mb-2 relative z-10">
											{title}
										</h3>
										<p className="text-text-primary font-inter mb-6 relative z-10">
											{description}
										</p>

										{/* Conditional Link Rendering - only show if the link object exists */}
										{link && (
											<Link
												to={link.to}
												className="text-primary font-bold font-ibm-plex-mono border-primary border px-4 py-2 mt-auto flex items-center gap-2 w-fit relative z-10 hover:bg-primary hover:text-white transition-colors"
											>
												{link.text}
												<ArrowUpRight size={20} />
											</Link>
										)}
									</div>
								);
							})}
						</div>
					))}
				</div>
			</Container>
		</section>
	);
}
