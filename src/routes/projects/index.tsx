import { createFileRoute } from "@tanstack/react-router";
import Container from "@/components/primitives/Container";
import Highlight from "@/components/primitives/Highlight";
import OSSButton from "@/components/primitives/OSSButton";
import Section from "@/components/primitives/Section";
import ProjectCard from "@/components/projects/ProjectCard";
import PageHeader from "@/components/shared/PageHeader";
import ProjectsRefreshNotice from "@/components/shared/ProjectsRefreshNotice";
import { ADINKRA } from "@/data/adinkra";
import { useProjects } from "@/hooks/useProjects";
import { groupProjects } from "@/lib/project-groups";

export const Route = createFileRoute("/projects/")({
	component: ProjectsPage,
});

function ProjectsPage() {
	const { data, isError, isFetching, refetch } = useProjects();
	const { ours, external } = groupProjects(data.data);

	return (
		<div>
			<PageHeader
				title={
					<>
						Open Source <Highlight>Projects</Highlight>
					</>
				}
				description="Tools our community builds in the open. Use them, report a problem, or send a fix."
				action={
					<OSSButton href="https://github.com/OSSAfrica" variant="outline">
						See Them on GitHub
					</OSSButton>
				}
				symbol={ADINKRA.helpMe}
			/>

			<section className="section">
				<Container>
					<h2 className="sr-only">Our projects</h2>
					{isError && (
						<ProjectsRefreshNotice
							retry={() => void refetch()}
							refreshing={isFetching}
						/>
					)}
					<ul className="grid gap-6 md:grid-cols-2">
						{ours.map((group) => (
							<li key={group.project.id}>
								<ProjectCard {...group} />
							</li>
						))}
					</ul>
				</Container>
			</section>

			{external.length > 0 && (
				<div className="[&>.section]:pt-0">
					<Section
						title="External Projects"
						description="We contribute to these too, but they are maintained outside of the OSSAfrica GitHub organization."
					>
						<ul className="grid gap-6">
							{external.map((project) => (
								<li key={project.id}>
									<ProjectCard project={project} />
								</li>
							))}
						</ul>
					</Section>
				</div>
			)}
		</div>
	);
}
