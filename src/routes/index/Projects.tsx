import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/primitives/Container";
import OSSButton from "@/components/primitives/OSSButton";
import {
	FEATURED_PROJECTS,
	type FeaturedProject,
} from "@/data/featured-projects";
import { useProjects } from "@/hooks/useProjects";
import { projectContributors } from "@/lib/contributors";
import { cn } from "@/lib/utils";

function ProjectLink({
	project,
	large = false,
}: {
	project: FeaturedProject;
	large?: boolean;
}) {
	return (
		<Link
			to="/projects/$slug"
			params={{ slug: project.id }}
			className="group flex h-full flex-col border border-input bg-white transition-colors duration-200 hover:border-primary-strong"
		>
			<div className={cn("flex-1 p-6", large && "md:p-10")}>
				<p className="type-small flex items-center justify-between gap-4 text-text-primary">
					{project.kind}
					<ArrowUpRight
						size={20}
						aria-hidden="true"
						className="shrink-0 text-primary-strong transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
					/>
				</p>
				<h3
					className={cn(
						"mt-2 text-dirt-color",
						large ? "type-heading md:mt-6" : "type-subheading",
					)}
				>
					{project.name}
				</h3>
				<p
					className={cn(
						"mt-2 max-w-lg text-text-primary",
						large ? "type-lead md:mt-4" : "type-body",
					)}
				>
					{project.summary}
				</p>
			</div>
			{large && project.commands && (
				<pre className="whitespace-pre-wrap wrap-anywhere bg-code-background p-6 text-sm leading-loose text-code-foreground md:px-10 md:py-8">
					<code>
						{project.commands.map((command) => (
							<span key={command} className="block">
								<span aria-hidden="true" className="text-primary select-none">
									${" "}
								</span>
								{command}
							</span>
						))}
					</code>
				</pre>
			)}
		</Link>
	);
}

/** The faces of the people behind the projects, from GitHub. */
function Contributors() {
	const { data } = useProjects();
	const people = projectContributors(data.data);
	if (!people.length) return null;

	return (
		<div className="mt-10 flex flex-col gap-x-8 gap-y-4 md:flex-row md:items-center">
			<h3 className="type-card text-dirt-color">Built by</h3>
			{/* Overlapping faces. Pointing at one lifts it out and shows its name. */}
			<ul className="flex flex-wrap pl-4">
				{people.map((person) => (
					<li
						key={person.login}
						className="relative -ml-4 focus-within:z-10 hover:z-10"
					>
						<a
							href={person.html_url}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={`${person.login} on GitHub`}
							className="group block rounded-full"
						>
							<img
								src={`${person.avatar_url}&s=128`}
								alt=""
								width={64}
								height={64}
								loading="lazy"
								className="size-11 rounded-full border-2 border-background bg-background object-cover transition duration-200 group-hover:-translate-y-2 group-hover:scale-115 group-hover:border-primary-strong group-focus-visible:-translate-y-2 group-focus-visible:scale-115 md:size-16 md:border-3"
							/>
							<span
								aria-hidden="true"
								className="pointer-events-none absolute bottom-full hidden md:block left-1/2 mb-4 -translate-x-1/2 translate-y-1 whitespace-nowrap bg-dirt-color px-2.5 py-1 font-ibm-plex-mono text-sm text-white opacity-0 transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
							>
								{person.login}
							</span>
						</a>
					</li>
				))}
			</ul>
		</div>
	);
}

export default function Projects() {
	const [main, ...others] = FEATURED_PROJECTS;
	return (
		<section className="section pt-0 md:pt-0">
			<Container>
				<div className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
					<div className="flex flex-col gap-4">
						<h2 className="type-heading text-dirt-color">Projects</h2>
						<p className="type-body max-w-xl text-text-primary">
							Open source tools our community builds and maintains. Use them, or
							help improve them.
						</p>
					</div>
					<OSSButton to="/projects" variant="outline" icon={false}>
						All Projects
					</OSSButton>
				</div>
				<ul className="grid gap-6 lg:grid-cols-12 lg:grid-rows-3">
					<li className="min-w-0 lg:col-span-7 lg:row-span-3">
						<ProjectLink project={main} large />
					</li>
					{others.map((project) => (
						<li key={project.id} className="lg:col-span-5">
							<ProjectLink project={project} />
						</li>
					))}
				</ul>
				<Contributors />
			</Container>
		</section>
	);
}
