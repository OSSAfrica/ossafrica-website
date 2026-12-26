import { BsPeopleFill } from "react-icons/bs";
import { FaCalendarDays, FaCodePullRequest } from "react-icons/fa6";
import { IoShieldSharp } from "react-icons/io5";
import { IconCard } from "@/components/primitives/Card";
import Container from "@/components/primitives/Container";
import Highlight from "@/components/primitives/Highlight";
import SectionHeading from "@/components/primitives/SectionHeading";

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
				flexClass: "flex-1 xl:flex-2",
			},
			{
				id: "knowledge-exchange",
				Icon: FaCalendarDays,
				title: "Knowledge Exchange",
				description:
					"Workshops, hackathons, and mentorship programs designed to elevate the skill level of African developers.",
				flexClass: "flex-1 xl:flex-3",
			},
		],
	},
];

export default function CommunityArchitecture() {
	return (
		<section className="section overflow-hidden bg-secondary text-white">
			<Container>
				<SectionHeading
					tone="dark"
					title={
						<>
							Architecture of Our <Highlight tone="dark">Community</Highlight>
						</>
					}
					description="We are building a decentralised hub where security researchers, developers, and open source enthusiasts converge to solve local problems with global standards."
				/>
				<div className="flex flex-col gap-6">
					{ARCHITECTURE_DATA.map((row) => (
						<div key={row.id} className="flex flex-col gap-6 lg:flex-row">
							{row.cards.map((card) => (
								<IconCard
									key={card.id}
									Icon={card.Icon}
									title={card.title}
									description={card.description}
									className={card.flexClass}
								/>
							))}
						</div>
					))}
				</div>
			</Container>
		</section>
	);
}
