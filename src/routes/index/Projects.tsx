import { ArrowLeft, ArrowRight } from "lucide-react";
import * as React from "react";
import Container from "@/components/primitives/Container";
import Highlight from "@/components/primitives/Highlight";
import OSSButton from "@/components/primitives/OSSButton";
import SectionHeading from "@/components/primitives/SectionHeading";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectsRefreshNotice from "@/components/shared/ProjectsRefreshNotice";
import {
	Carousel,
	type CarouselApi,
	CarouselContent,
	CarouselItem,
} from "@/components/ui/carousel";
import { useProjects } from "@/hooks/useProjects";

const arrowClass =
	"grid size-11 cursor-pointer place-content-center border border-primary-strong text-primary-strong transition-colors hover:bg-primary-strong hover:text-white";

export default function Projects() {
	const [api, setApi] = React.useState<CarouselApi>();
	const { data, isError, isFetching, refetch } = useProjects();

	return (
		<section className="section relative z-10 overflow-hidden bg-background">
			<div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
				<div className="absolute top-1/2 left-1/2 h-3/4 w-3/4 -translate-x-1/2 -translate-y-1/2 -rotate-12 rounded-full bg-ring/15 blur-[120px]" />
			</div>

			<Container>
				<SectionHeading
					title={
						<>
							<Highlight>Open Source</Highlight> Projects
						</>
					}
					description="Some of the open source projects our community is actively working on."
					action={
						<div className="flex flex-wrap gap-3">
							<button
								type="button"
								aria-label="Previous project"
								className={arrowClass}
								onClick={() => api?.scrollPrev()}
							>
								<ArrowLeft size={18} />
							</button>
							<button
								type="button"
								aria-label="Next project"
								className={arrowClass}
								onClick={() => api?.scrollNext()}
							>
								<ArrowRight size={18} />
							</button>
							<OSSButton to="/projects">See More</OSSButton>
						</div>
					}
				/>
				{isError && (
					<ProjectsRefreshNotice
						retry={() => void refetch()}
						refreshing={isFetching}
					/>
				)}
			</Container>

			{/* Starts level with the page content and runs off the right edge. */}
			<div className="pl-page">
				<Carousel setApi={setApi} opts={{ align: "start", loop: true }}>
					<CarouselContent className="-ml-6">
						{data.data.map((project) => (
							<CarouselItem
								key={project.id}
								className="basis-[90%] pl-6 md:basis-110"
							>
								<ProjectCard project={project} />
							</CarouselItem>
						))}
					</CarouselContent>
				</Carousel>
			</div>
		</section>
	);
}
