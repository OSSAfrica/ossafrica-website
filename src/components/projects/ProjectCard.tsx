import { Link } from "@tanstack/react-router";
import { GitFork, Settings, Star } from "lucide-react";
import { cardClass, IconBox } from "@/components/primitives/Card";
import {
	Badge,
	ExternalBadge,
	StatusBadge,
} from "@/components/projects/ProjectBadges";
import type { ProjectResource } from "@/hooks/useProjects";
import { cn } from "@/lib/utils";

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

export default function ProjectCard({ project }: { project: ProjectResource }) {
	const a = project.attributes;
	return (
		<Link
			to="/projects/$slug"
			params={{ slug: project.id }}
			className={cn(
				cardClass,
				"group h-full transition-shadow duration-300 hover:shadow-xl",
			)}
		>
			<ProjectLogo project={a} />
			<div className="flex flex-wrap gap-2">
				{a.is_external && <ExternalBadge />}
				<StatusBadge status={a.status} />
			</div>
			<h3 className="type-card text-dirt-color transition-colors group-hover:text-primary-strong">
				{a.title}
			</h3>
			<p className="type-body flex-1 text-text-primary">{a.description}</p>
			{a.tags.length > 0 && (
				<div className="flex flex-wrap gap-2">
					{a.tags.map((tag) => (
						<Badge key={tag}>{tag}</Badge>
					))}
				</div>
			)}
			<div className="flex items-center gap-4 font-ibm-plex-mono text-sm text-text-primary">
				<span className="flex items-center gap-1.5">
					<Star size={16} aria-hidden="true" />
					<span className="sr-only">Stars:</span>
					{a.github_stars.toLocaleString()}
				</span>
				<span className="flex items-center gap-1.5">
					<GitFork size={16} aria-hidden="true" />
					<span className="sr-only">Forks:</span>
					{a.github_forks.toLocaleString()}
				</span>
			</div>
		</Link>
	);
}
