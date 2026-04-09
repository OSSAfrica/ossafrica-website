import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
	ArrowLeft,
	ExternalLink,
	GitFork,
	Settings,
	Users,
} from "lucide-react";
import Container from "@/components/primitives/Container";
import OSSButton from "@/components/primitives/OSSButton";
import PageHeader from "@/components/shared/PageHeader";
import { projects } from "@/routes/index/Projects";

export const Route = createFileRoute("/projects/$slug")({
	loader: ({ params }) => {
		const project = projects.find((p) => p.slug === params.slug);
		if (!project) throw notFound();
		return project;
	},
	component: ProjectDetail,
});

const STATUS_STYLES = {
	Active: "bg-green-100 text-green-700",
	"In Progress": "bg-yellow-100 text-yellow-700",
	Completed: "bg-blue-100 text-blue-700",
};

export default function ProjectDetail() {
	const project = Route.useLoaderData();

	return (
		<div>
			<PageHeader
				title={
					<>
						<span className="text-dirt-color">{project.title}</span>
					</>
				}
			/>

			<section className="py-16 md:py-24">
				<Container>
					<Link
						to="/"
						className="inline-flex items-center gap-2 font-ibm-plex-mono text-sm text-primary mb-12 hover:underline"
					>
						<ArrowLeft size={16} />
						Back to Home
					</Link>

					<div className="flex flex-col lg:flex-row gap-16">
						{/* Main content */}
						<div className="flex-1 flex flex-col gap-8">
							<div className="flex items-center gap-3">
								<div className="bg-[#FFF5F0] p-3">
									<Settings className="text-[#D47E53]" size={32} />
								</div>
								<span
									className={`font-ibm-plex-mono text-sm px-3 py-1 font-semibold ${STATUS_STYLES[project.status]}`}
								>
									{project.status}
								</span>
							</div>

							<div>
								<h2 className="font-ibm-plex-mono text-3xl md:text-4xl font-bold text-dirt-color mb-4">
									About This Project
								</h2>
								<p className="font-inter text-lg text-text-primary leading-relaxed">
									{project.longDescription}
								</p>
							</div>

							<div>
								<h3 className="font-ibm-plex-mono text-lg font-semibold text-dirt-color mb-3">
									Tech Stack
								</h3>
								<div className="flex flex-wrap gap-2">
									{project.tags.map((tag) => (
										<span
											key={tag}
											className="bg-[#FFF5F0] text-[#D47E53] px-4 py-2 font-ibm-plex-mono text-sm"
										>
											{tag}
										</span>
									))}
								</div>
							</div>
						</div>

						{/* Sidebar */}
						<div className="lg:w-80 flex flex-col gap-6">
							<div className="bg-secondary text-white p-8 flex flex-col gap-6">
								<h3 className="font-ibm-plex-mono text-lg font-bold tracking-widest uppercase">
									Project Stats
								</h3>

								<div className="flex items-center gap-3">
									<Users size={20} className="opacity-70" />
									<div>
										<p className="font-ibm-plex-mono text-2xl font-bold">
											{project.contributors}
										</p>
										<p className="font-inter text-sm opacity-70">
											Contributors
										</p>
									</div>
								</div>

								<div className="flex items-center gap-3">
									<GitFork size={20} className="opacity-70" />
									<div>
										<p className="font-ibm-plex-mono text-sm font-semibold opacity-90">
											Open Source
										</p>
										<p className="font-inter text-sm opacity-70">
											Free to use & contribute
										</p>
									</div>
								</div>

								<OSSButton
									href={project.repoUrl}
									icon={false}
									className="bg-white text-dirt-color px-5 py-3 hover:bg-primary hover:text-white justify-center gap-2"
								>
									<ExternalLink size={16} />
									View Repository
								</OSSButton>
							</div>

							<div className="border border-[#E5E5E5] p-8">
								<h3 className="font-ibm-plex-mono text-base font-bold text-dirt-color mb-4 tracking-widest uppercase">
									Want to Contribute?
								</h3>
								<p className="font-inter text-sm text-text-primary leading-relaxed mb-5">
									Join the community and help build open source solutions for
									Africa.
								</p>
								<OSSButton
									href="https://github.com/ossafrica"
									className="text-primary border border-primary px-4 py-2 hover:bg-primary hover:text-white text-sm"
								>
									Get Involved
								</OSSButton>
							</div>
						</div>
					</div>
				</Container>
			</section>
		</div>
	);
}
