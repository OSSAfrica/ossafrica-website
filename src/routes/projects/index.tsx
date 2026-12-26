import { createFileRoute } from "@tanstack/react-router";
import Container from "@/components/primitives/Container";
import Highlight from "@/components/primitives/Highlight";
import ProjectCard from "@/components/projects/ProjectCard";
import PageHeader from "@/components/shared/PageHeader";
import ProjectsRefreshNotice from "@/components/shared/ProjectsRefreshNotice";
import { useProjects } from "@/hooks/useProjects";

export const Route = createFileRoute("/projects/")({
	component: ProjectsPage,
});

function ProjectsPage() {
	const { data, isError, isFetching, refetch } = useProjects();

	return (
		<div>
			<PageHeader
				title={
					<>
						<Highlight>Open Source</Highlight> Projects
					</>
				}
			/>

			<section className="section">
				<Container>
					<p className="type-lead text-text-primary mb-12 max-w-2xl">
						Open source projects our community is actively building.
					</p>

					{isError && (
						<ProjectsRefreshNotice
							retry={() => void refetch()}
							refreshing={isFetching}
						/>
					)}
					<div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
						{data.data.map((project) => (
							<ProjectCard key={project.id} project={project} />
						))}
					</div>
				</Container>
			</section>
		</div>
	);
}
