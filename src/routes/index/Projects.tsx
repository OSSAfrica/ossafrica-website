import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Settings } from "lucide-react";
import * as React from "react";
import Container from "@/components/primitives/Container";
import OSSButton from "@/components/primitives/OSSButton";
import { Button } from "@/components/ui/button";
import {
	Carousel,
	type CarouselApi,
	CarouselContent,
	CarouselItem,
} from "@/components/ui/carousel";

export interface Project {
	slug: string;
	title: string;
	description: string;
	tags: string[];
	status: "Active" | "In Progress" | "Completed";
	contributors: number;
	repoUrl: string;
	longDescription: string;
}

export const projects: Project[] = [
	{
		slug: "afya-open-health",
		title: "Afya Open Health",
		description:
			"An open-source electronic health records system built for African clinics with offline-first support and local language interfaces.",
		tags: ["React", "Django", "PostgreSQL", "PWA"],
		status: "Active",
		contributors: 24,
		repoUrl: "https://github.com/ossafrica",
		longDescription:
			"Afya Open Health is a community-driven EHR platform designed specifically for low-resource healthcare settings across Africa. It supports offline-first workflows, multi-language interfaces, and integrates with national health registries. Built by African developers for African clinics.",
	},
	{
		slug: "sauti-sms-gateway",
		title: "Sauti SMS Gateway",
		description:
			"A lightweight SMS-based communication gateway enabling civic tech apps to reach users without internet access.",
		tags: ["Node.js", "Twilio", "Redis", "Docker"],
		status: "Active",
		contributors: 11,
		repoUrl: "https://github.com/ossafrica",
		longDescription:
			"Sauti (Swahili for 'voice') is an open SMS gateway that bridges the gap between modern web applications and feature phone users. It powers civic tech tools, agricultural advisories, and emergency alerts across East and West Africa.",
	},
	{
		slug: "ubuntu-id",
		title: "Ubuntu ID",
		description:
			"A decentralised digital identity framework for unbanked and undocumented citizens using biometric and community vouching.",
		tags: ["Rust", "IPFS", "Zero-Knowledge", "Biometrics"],
		status: "In Progress",
		contributors: 18,
		repoUrl: "https://github.com/ossafrica",
		longDescription:
			"Ubuntu ID tackles the identity gap affecting hundreds of millions of Africans. Using zero-knowledge proofs and community vouching, it creates verifiable digital identities without relying on centralised government databases — enabling access to financial services, healthcare, and education.",
	},
	{
		slug: "jua-solar-monitor",
		title: "Jua Solar Monitor",
		description:
			"IoT firmware and dashboard for monitoring off-grid solar installations in rural communities.",
		tags: ["C++", "MQTT", "Next.js", "InfluxDB"],
		status: "Active",
		contributors: 9,
		repoUrl: "https://github.com/ossafrica",
		longDescription:
			"Jua (Swahili for 'sun') is an open IoT stack for solar energy monitoring. It collects real-time data from off-grid solar panels, batteries, and inverters, and surfaces it through a clean dashboard — helping communities and NGOs track energy usage and predict maintenance needs.",
	},
	{
		slug: "pata-jobs",
		title: "Pata Jobs",
		description:
			"An open job board and matching platform connecting African developers with remote-friendly tech opportunities.",
		tags: ["Next.js", "Supabase", "TypeScript", "Algolia"],
		status: "In Progress",
		contributors: 15,
		repoUrl: "https://github.com/ossafrica",
		longDescription:
			"Pata Jobs (Swahili for 'get jobs') is a community-built job platform focused on African tech talent. It features skills-based matching, verified employer profiles, and a transparent salary database — all open source and free for job seekers.",
	},
	{
		slug: "usalama-sec-toolkit",
		title: "Usalama Sec Toolkit",
		description:
			"A curated open-source security toolkit tailored for African infrastructure — from mobile money APIs to government portals.",
		tags: ["Python", "Go", "OWASP", "Docker"],
		status: "Active",
		contributors: 31,
		repoUrl: "https://github.com/ossafrica",
		longDescription:
			"Usalama (Swahili for 'security') is a collection of open-source security tools, scripts, and guides specifically adapted for the African tech landscape. It covers mobile money API security, common vulnerabilities in local fintech stacks, and hardening guides for government web portals.",
	},
];

function ProjectCard({ project }: { project: Project }) {
	return (
		<Link
			to="/projects/$slug"
			params={{ slug: project.slug }}
			className="block h-full group/card"
		>
			<div className="bg-white border border-[#E5E5E5] p-8 h-full flex flex-col gap-6 transition-shadow duration-300 hover:shadow-xl">
				<div className="bg-[#FFF5F0] p-3 w-fit">
					<Settings className="text-[#D47E53]" size={32} />
				</div>
				<div className="space-y-4">
					<h3 className="font-ibm-plex-mono text-xl md:text-2xl font-bold text-dirt-color group-hover/card:text-primary transition-colors">
						{project.title}
					</h3>
					<p className="text-[#666666] font-inter text-base leading-relaxed">
						{project.description}
					</p>
				</div>
				<div className="flex flex-wrap gap-2 mt-auto">
					{project.tags.map((tag) => (
						<span
							key={tag}
							className="bg-[#FFF5F0] text-[#D47E53] px-3 py-1 font-ibm-plex-mono text-sm"
						>
							{tag}
						</span>
					))}
				</div>
			</div>
		</Link>
	);
}

export default function Projects() {
	const [api, setApi] = React.useState<CarouselApi>();

	return (
		<div className="bg-background shadow-2xl relative z-10 py-12 md:py-16 pb-20 md:pb-32 overflow-hidden">
			{/* Diagonal Background Decoration */}
			<div className="absolute inset-0 overflow-hidden -z-10 pointer-events-none">
				<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-ring/15 blur-[120px] -rotate-12 rounded-full" />
			</div>

			<Container>
				<h2 className="font-ibm-plex-mono text-4xl md:text-5xl lg:text-6xl font-medium leading-tight text-dirt-color mt-12 md:mt-20">
					<span className="bg-dirt-color text-white px-3 py-1 inline-block mt-2">
						Open Source
					</span>{" "}
					Projects
				</h2>
				<div className="flex flex-col gap-2 items-start justify-between md:flex-row lg:items-center mt-5">
					<p className="text-text-primary font-inter text-lg lg:text-xl md:max-w-[60%]">
						Some ongoing open source project our community is actively working
						on.
					</p>
					<OSSButton
						to="/projects"
						className="text-white bg-primary border-primary border px-4 py-2"
					>
						See More
					</OSSButton>
				</div>
				<div className="flex justify-end mt-10 gap-2 mb-20">
					<Button
						variant="ghost"
						size="icon"
						aria-label="Previous project"
						className="bg-primary text-white rounded-none cursor-pointer"
						onClick={() => api?.scrollPrev()}
					>
						<ArrowLeft />
					</Button>
					<Button
						variant="ghost"
						size="icon"
						aria-label="Next project"
						className="bg-primary text-white rounded-none cursor-pointer"
						onClick={() => api?.scrollNext()}
					>
						<ArrowRight />
					</Button>
				</div>
			</Container>

			{/* Edge-to-Edge Carousel Wrapper */}
			<div className="w-full overflow-hidden mt-10 pl-6">
				<Carousel setApi={setApi} opts={{ align: "start", loop: true }}>
					<CarouselContent className="overflow-visible -ml-6">
						{projects.map((project) => (
							<CarouselItem
								key={project.title}
								className="pl-6 basis-[90%] md:basis-[500px]"
							>
								<ProjectCard project={project} />
							</CarouselItem>
						))}
					</CarouselContent>
				</Carousel>
			</div>
		</div>
	);
}
