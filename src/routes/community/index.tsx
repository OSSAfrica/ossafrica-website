import { createFileRoute } from "@tanstack/react-router";
import {
	Code2,
	GitPullRequest,
	MapPin,
	MessageCircle,
	Users,
} from "lucide-react";
import type React from "react";
import Container from "@/components/primitives/Container";
import OSSButton from "@/components/primitives/OSSButton";
import PageHeader from "@/components/shared/PageHeader";

export const Route = createFileRoute("/community/")({
	component: CommunityPage,
});

const STATS = [
	{ label: "Community Members", value: "2,400+" },
	{ label: "African Countries", value: "28" },
	{ label: "Open Source Projects", value: "40+" },
	{ label: "Events Hosted", value: "60+" },
];

type WayToJoin =
	| {
			Icon: React.ElementType;
			title: string;
			description: string;
			label: string;
			href: string;
			to?: never;
	  }
	| {
			Icon: React.ElementType;
			title: string;
			description: string;
			label: string;
			to: string;
			href?: never;
	  };

const WAYS_TO_JOIN: WayToJoin[] = [
	{
		Icon: MessageCircle,
		title: "Join the Discord",
		description:
			"Connect with developers, security researchers, and open source enthusiasts across Africa in real time.",
		href: "https://discord.gg/PfqjfXxYzh",
		label: "Join Discord",
	},
	{
		Icon: GitPullRequest,
		title: "Contribute to Projects",
		description:
			"Pick up an issue, review a PR, or start a new project. All skill levels welcome.",
		to: "/projects",
		label: "Browse Projects",
	},
	{
		Icon: Users,
		title: "Attend Events",
		description:
			"Join meetups, hackathons, and workshops happening across the continent.",
		to: "/events",
		label: "See Events",
	},
	{
		Icon: Code2,
		title: "Mentor or Be Mentored",
		description:
			"Share your expertise or find a guide. Our mentorship programme connects experience with ambition.",
		href: "https://discord.gg/PfqjfXxYzh",
		label: "Get Involved",
	},
];

const CHAPTERS = [
	{ city: "Lagos", country: "Nigeria", members: 340 },
	{ city: "Nairobi", country: "Kenya", members: 280 },
	{ city: "Accra", country: "Ghana", members: 210 },
	{ city: "Kigali", country: "Rwanda", members: 175 },
	{ city: "Cape Town", country: "South Africa", members: 160 },
	{ city: "Kampala", country: "Uganda", members: 130 },
	{ city: "Dar es Salaam", country: "Tanzania", members: 115 },
	{ city: "Abidjan", country: "Côte d'Ivoire", members: 95 },
];

const CONTRIBUTORS = [
	{
		name: "Amara Diallo",
		role: "Security Researcher",
		country: "Senegal",
		github: "amaradiallo",
	},
	{
		name: "Kwame Asante",
		role: "Open Source Maintainer",
		country: "Ghana",
		github: "kwameasante",
	},
	{
		name: "Fatima Al-Rashid",
		role: "Full Stack Developer",
		country: "Egypt",
		github: "fatimarashid",
	},
	{
		name: "Chidi Okonkwo",
		role: "DevOps Engineer",
		country: "Nigeria",
		github: "chidiokonkwo",
	},
	{
		name: "Aisha Mwangi",
		role: "Frontend Developer",
		country: "Kenya",
		github: "aishamwangi",
	},
	{
		name: "Tendai Moyo",
		role: "Penetration Tester",
		country: "Zimbabwe",
		github: "tendaimoyo",
	},
];

export default function CommunityPage() {
	return (
		<div>
			<PageHeader
				title={
					<>
						<span className="text-dirt-color">Our </span>
						<span className="bg-dirt-color text-white px-3 py-1 inline-block mt-2">
							Community
						</span>
					</>
				}
			/>

			{/* Stats */}
			<section className="bg-secondary text-white py-16">
				<Container>
					<div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
						{STATS.map((stat) => (
							<div key={stat.label} className="flex flex-col gap-2">
								<span className="font-ibm-plex-mono text-4xl md:text-5xl font-bold text-footer-ossafrica">
									{stat.value}
								</span>
								<span className="font-inter text-sm opacity-70">
									{stat.label}
								</span>
							</div>
						))}
					</div>
				</Container>
			</section>

			{/* Get Involved */}
			<section className="py-16 md:py-24">
				<Container>
					<h2 className="font-ibm-plex-mono text-4xl md:text-5xl font-medium text-dirt-color mb-4">
						Get Involved
					</h2>
					<p className="font-inter text-lg text-text-primary mb-12 max-w-2xl">
						There are many ways to be part of OSSAfrica — find the one that fits
						you.
					</p>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
						{WAYS_TO_JOIN.map((item) => (
							<div
								key={item.title}
								className="bg-white border border-[#E5E5E5] p-8 flex flex-col gap-4"
							>
								<div className="bg-primary/10 p-3 w-fit">
									<item.Icon className="text-primary" size={28} />
								</div>
								<h3 className="font-ibm-plex-mono text-xl font-bold text-dirt-color">
									{item.title}
								</h3>
								<p className="font-inter text-sm text-[#666666] leading-relaxed flex-1">
									{item.description}
								</p>
								{item.href ? (
									<OSSButton
										href={item.href}
										className="text-primary border border-primary px-4 py-2 hover:bg-primary hover:text-white text-sm w-fit mt-2"
									>
										{item.label}
									</OSSButton>
								) : (
									<OSSButton
										to={item.to ?? ""}
										className="text-primary border border-primary px-4 py-2 hover:bg-primary hover:text-white text-sm w-fit mt-2"
									>
										{item.label}
									</OSSButton>
								)}
							</div>
						))}
					</div>
				</Container>
			</section>

			{/* Chapters */}
			<section className="py-16 md:py-24 bg-secondary text-white">
				<Container>
					<h2 className="font-ibm-plex-mono text-4xl md:text-5xl font-medium mb-4">
						Community{" "}
						<span className="bg-footer-ossafrica text-secondary px-3 py-1 inline-block mt-2">
							Chapters
						</span>
					</h2>
					<p className="font-inter text-lg opacity-80 mb-12 max-w-2xl">
						OSSAfrica has an active presence across the continent. Find your
						local chapter.
					</p>
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
						{CHAPTERS.map((chapter) => (
							<div
								key={chapter.city}
								className="border border-white/10 p-6 flex flex-col gap-3 hover:border-primary/60 transition-colors"
							>
								<div className="flex items-center gap-2 text-primary">
									<MapPin size={16} />
									<span className="font-ibm-plex-mono text-sm font-semibold">
										{chapter.country}
									</span>
								</div>
								<h3 className="font-ibm-plex-mono text-xl font-bold">
									{chapter.city}
								</h3>
								<p className="font-inter text-sm opacity-60">
									{chapter.members} members
								</p>
							</div>
						))}
					</div>
				</Container>
			</section>

			{/* Featured Contributors */}
			<section className="py-16 md:py-24">
				<Container>
					<h2 className="font-ibm-plex-mono text-4xl md:text-5xl font-medium text-dirt-color mb-4">
						Featured{" "}
						<span className="bg-dirt-color text-white px-3 py-1 inline-block mt-2">
							Contributors
						</span>
					</h2>
					<p className="font-inter text-lg text-text-primary mb-12 max-w-2xl">
						Meet some of the people building OSSAfrica.
					</p>
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
						{CONTRIBUTORS.map((contributor) => (
							<a
								key={contributor.github}
								href={`https://github.com/${contributor.github}`}
								target="_blank"
								rel="noreferrer"
								className="group bg-white border border-[#E5E5E5] p-6 flex items-center gap-5 hover:shadow-lg transition-shadow"
							>
								<img
									src={`https://github.com/${contributor.github}.png`}
									alt={contributor.name}
									className="w-14 h-14 rounded-full object-cover shrink-0 bg-primary/10"
									onError={(e) => {
										(e.target as HTMLImageElement).src =
											`https://ui-avatars.com/api/?name=${encodeURIComponent(contributor.name)}&background=d47e53&color=fff`;
									}}
								/>
								<div className="flex flex-col gap-1 min-w-0">
									<h3 className="font-ibm-plex-mono font-bold text-dirt-color group-hover:text-primary transition-colors truncate">
										{contributor.name}
									</h3>
									<p className="font-inter text-sm text-[#666666] truncate">
										{contributor.role}
									</p>
									<div className="flex items-center gap-1 text-xs text-primary/70 font-inter">
										<MapPin size={12} />
										{contributor.country}
									</div>
								</div>
							</a>
						))}
					</div>
				</Container>
			</section>
		</div>
	);
}
