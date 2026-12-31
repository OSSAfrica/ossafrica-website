import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { FaDiscord, FaWhatsapp } from "react-icons/fa";
import Highlight from "@/components/primitives/Highlight";
import LinkList from "@/components/primitives/LinkList";
import Section from "@/components/primitives/Section";
import PageHeader from "@/components/shared/PageHeader";
import { ADINKRA } from "@/data/adinkra";
import { DISCORD_URL, WHATSAPP_URL } from "@/data/community";

export const Route = createFileRoute("/community/")({
	component: CommunityPage,
});

const PLACES = [
	{
		name: "Discord",
		description:
			"Talk with developers, security researchers, and open source enthusiasts in real time.",
		href: DISCORD_URL,
		Icon: FaDiscord,
	},
	{
		name: "WhatsApp",
		description:
			"Get announcements, share opportunities, and chat with members.",
		href: WHATSAPP_URL,
		Icon: FaWhatsapp,
	},
];

const WAYS = [
	{
		title: "Contribute to projects",
		description:
			"Pick up an issue, review a PR, or start a new project. All skill levels welcome.",
		to: "/projects",
	},
	{
		title: "Volunteer with us",
		description:
			"Help run events, support members, or work on projects. There are roles for developers and non-developers.",
		to: "/volunteer",
	},
	{
		title: "Attend events",
		description:
			"Join meetups, hackathons, and workshops happening across the continent.",
		to: "/events",
	},
	{
		title: "Mentor or be mentored",
		description:
			"Share your expertise or find a guide. Ask for either on Discord.",
		href: DISCORD_URL,
	},
];

function CommunityPage() {
	return (
		<div>
			<PageHeader
				title={
					<>
						Our <Highlight>Community</Highlight>
					</>
				}
				description="Developers, security researchers, and open source enthusiasts from across Africa, learning and building together."
				symbol={ADINKRA.chain}
				cloth={
					<>
						<i lang="ak">Baako Mmu Man</i>, “one person does not govern a
						nation”. A kente cloth from Ghana, later named Fathia Fata Nkrumah.{" "}
						<a
							href="https://www.adinkrasymbols.org/pages/kente-cloth/"
							target="_blank"
							rel="noopener noreferrer"
							className="text-primary-strong underline underline-offset-4"
						>
							About kente
						</a>
					</>
				}
			/>

			{/* The site's "Join Us" buttons open the page here. */}
			<Section
				id="get-involved"
				title="Join Us"
				description="Pick the one you already use. You can join both."
			>
				<ul className="grid gap-6 sm:grid-cols-2">
					{PLACES.map(({ name, description, href, Icon }) => (
						<li key={name}>
							<a
								href={href}
								target="_blank"
								rel="noopener noreferrer"
								className="group flex h-full flex-col border border-input bg-white p-6 transition-colors duration-200 hover:border-primary-strong md:p-8"
							>
								<span className="flex items-start justify-between text-primary-strong">
									<Icon size={40} aria-hidden="true" />
									<ArrowUpRight
										size={20}
										aria-hidden="true"
										className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
									/>
								</span>
								<h3 className="type-subheading mt-8 text-dirt-color">{name}</h3>
								<p className="type-body mt-2 text-text-primary">
									{description}
								</p>
							</a>
						</li>
					))}
				</ul>
			</Section>

			<div className="[&>.section]:pt-0">
				<Section
					title="Take Part"
					description="There are many ways to be part of OSSAfrica. Find the one that fits you."
				>
					<LinkList items={WAYS} />
				</Section>
			</div>
		</div>
	);
}
