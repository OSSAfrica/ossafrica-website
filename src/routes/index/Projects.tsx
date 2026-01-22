import Container from "@/components/primitives/Container";
import { Button } from "@/components/ui/button";
import {
	Carousel,
	type CarouselApi,
	CarouselContent,
	CarouselItem,
} from "@/components/ui/carousel";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Settings } from "lucide-react";
import * as React from "react";

interface Project {
	title: string;
	description: string;
	tags: string[];
}

const projects: Project[] = [
	{
		title: "Project #1",
		description:
			"This is a sample project brief description. This is a placeholder content. Replace with an actual content",
		tags: ["AI/ML", "Next.js", "Django", "AWS", "3 More"],
	},
	{
		title: "Project #2",
		description:
			"This is a sample project brief description. This is a placeholder content. Replace with an actual content",
		tags: ["AI/ML", "Next.js", "Django", "AWS", "3 More"],
	},
	{
		title: "Project #3",
		description:
			"This is a sample project brief description. This is a placeholder content. Replace with an actual content",
		tags: ["AI/ML", "Next.js", "Django", "AWS", "3 More"],
	},
	{
		title: "Project #4",
		description:
			"This is a sample project brief description. This is a placeholder content. Replace with an actual content",
		tags: ["AI/ML", "Next.js", "Django", "AWS", "3 More"],
	},
	{
		title: "Project #5",
		description:
			"This is a sample project brief description. This is a placeholder content. Replace with an actual content",
		tags: ["AI/ML", "Next.js", "Django", "AWS", "3 More"],
	},
	{
		title: "Project #5",
		description:
			"This is a sample project brief description. This is a placeholder content. Replace with an actual content",
		tags: ["AI/ML", "Next.js", "Django", "AWS", "3 More"],
	},
];

function ProjectCard({ project }: { project: Project }) {
	return (
		<div className="bg-white border border-[#E5E5E5] p-8 h-full flex flex-col gap-6">
			<div className="bg-[#FFF5F0] p-3 w-fit">
				<Settings className="text-[#D47E53]" size={32} />
			</div>
			<div className="space-y-4">
				<h3 className="font-ibm-plex-mono text-xl md:text-2xl font-bold text-dirt-color">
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
				<h2 className="font-ibm-plex-mono text-5xl md:text-6xl font-medium leading-tight text-dirt-color mt-12 md:mt-20">
					<span className="bg-dirt-color text-white px-3 py-1 inline-block mt-2">
						Open Source
					</span>{" "}
					Projects
				</h2>
				<div className="flex flex-col gap-2 items-start justify-between md:flex-row lg:items-center mt-5">
					<p className="text-text-primary font-inter text-lg md:max-w-[60%]">
						Some ongoing open source project our community is actively working
						on.
					</p>
					<Link
						to={"/"}
						className="text-white bg-primary font-bold font-ibm-plex-mono border-primary border px-4 py-2 flex items-center gap-2"
					>
						See More
						<ArrowUpRight size={20} />
					</Link>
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
