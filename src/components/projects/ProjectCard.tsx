import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Settings } from "lucide-react";
import { IconBox } from "@/components/primitives/Card";
import type { ProjectResource } from "@/hooks/useProjects";
import type { ProjectGroup } from "@/lib/project-groups";

/** The square with a project's logo, or a gear when it has none. */
export function ProjectLogo({
	project,
}: {
	project: ProjectResource["attributes"];
}) {
	const imageUrl = project.logo || project.github_avatar_url;
	return (
		<IconBox>
			{imageUrl ? (
				<img src={imageUrl} alt="" className="object-contain" />
			) : (
				<Settings />
			)}
		</IconBox>
	);
}

/** One project, with links to its docs and tools. The whole card is a link. */
export default function ProjectCard({
	project,
	featured,
	related = [],
}: Omit<ProjectGroup, "related"> & Partial<Pick<ProjectGroup, "related">>) {
	const a = project.attributes;
	const facts = [
		a.language_breakdown[0]?.name,
		a.license,
		a.open_issues_count > 0 &&
			`${a.open_issues_count} open ${a.open_issues_count === 1 ? "issue" : "issues"}`,
	].filter(Boolean);

	return (
		<article className="group relative flex h-full flex-col border border-input bg-white p-6 transition-colors duration-200 hover:border-primary-strong md:p-8">
			<p className="type-small flex items-center justify-between gap-4 text-text-primary">
				{featured?.kind ?? project.id.split("/")[0]}
				<ArrowUpRight
					size={20}
					aria-hidden="true"
					className="shrink-0 text-primary-strong transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
				/>
			</p>
			<h3 className="type-subheading mt-2 text-dirt-color wrap-anywhere">
				<Link
					to="/projects/$slug"
					params={{ slug: project.id }}
					className="after:absolute after:inset-0"
				>
					{featured?.name ?? a.title}
				</Link>
			</h3>
			<p className="type-body mt-2 text-text-primary">
				{featured?.summary ?? a.description}
			</p>
			<div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-1 pt-6">
				<p className="type-small text-text-primary">{facts.join(" · ")}</p>
				{related.length > 0 && (
					<ul className="relative z-10 flex flex-wrap gap-x-5">
						{related.map((item) => (
							<li key={item.id}>
								<Link
									to="/projects/$slug"
									params={{ slug: item.id }}
									className="type-small inline-block py-2 text-primary-strong underline underline-offset-4 hover:text-dirt-color"
								>
									{item.label}
								</Link>
							</li>
						))}
					</ul>
				)}
			</div>
		</article>
	);
}
