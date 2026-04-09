import { createFileRoute } from "@tanstack/react-router";
import { Settings } from "lucide-react";
import { Link } from "@tanstack/react-router";
import Container from "@/components/primitives/Container";
import PageHeader from "@/components/shared/PageHeader";
import { projects } from "@/routes/index/Projects";

export const Route = createFileRoute("/projects/")({
	component: ProjectsPage,
});

const STATUS_STYLES = {
	Active: "bg-green-100 text-green-700",
	"In Progress": "bg-yellow-100 text-yellow-700",
	Completed: "bg-blue-100 text-blue-700",
};

export default function ProjectsPage() {
	return (
		<div>
			<PageHeader
				title={
					<>
						<span className="bg-dirt-color text-white px-3 py-1 inline-block mr-3">
							Open Source
						</span>
						<span className="text-dirt-color">Projects</span>
					</>
				}
			/>

			<section className="py-16 md:py-24">
				<Container>
					<p className="font-inter text-lg text-text-primary mb-12 max-w-2xl">
						Open source projects our community is actively building — from
						healthcare to identity, energy to security.
					</p>

					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						{projects.map((project) => (
							<Link
								key={project.slug}
								to="/projects/$slug"
								params={{ slug: project.slug }}
								className="group bg-white border border-[#E5E5E5] p-8 flex flex-col gap-6 hover:shadow-xl transition-shadow duration-300"
							>
								<div className="flex items-center justify-between">
									<div className="bg-[#FFF5F0] p-3">
										<Settings className="text-[#D47E53]" size={28} />
									</div>
									<span
										className={`font-ibm-plex-mono text-xs px-3 py-1 font-semibold ${STATUS_STYLES[project.status]}`}
									>
										{project.status}
									</span>
								</div>

								<div className="flex flex-col gap-3 flex-1">
									<h3 className="font-ibm-plex-mono text-xl font-bold text-dirt-color group-hover:text-primary transition-colors">
										{project.title}
									</h3>
									<p className="font-inter text-sm text-[#666666] leading-relaxed">
										{project.description}
									</p>
								</div>

								<div className="flex flex-wrap gap-2 mt-auto">
									{project.tags.map((tag) => (
										<span
											key={tag}
											className="bg-[#FFF5F0] text-[#D47E53] px-3 py-1 font-ibm-plex-mono text-xs"
										>
											{tag}
										</span>
									))}
								</div>
							</Link>
						))}
					</div>
				</Container>
			</section>
		</div>
	);
}
