import { createFileRoute, Link } from "@tanstack/react-router";
import {
	AlertCircle,
	ArrowLeft,
	ExternalLink,
	GitFork,
	Globe,
	Scale,
	Star,
	Users,
} from "lucide-react";
import { cardClass } from "@/components/primitives/Card";
import Container from "@/components/primitives/Container";
import OSSButton from "@/components/primitives/OSSButton";
import {
	Badge,
	ExternalBadge,
	StatusBadge,
} from "@/components/projects/ProjectBadges";
import { ProjectLogo } from "@/components/projects/ProjectCard";
import ProjectReadme from "@/components/projects/ProjectReadme";
import ErrorPage from "@/components/shared/ErrorPage";
import { ExternalProjectNotice } from "@/components/shared/ExternalProjectNotice";
import NotFound from "@/components/shared/NotFound";
import PageHeader from "@/components/shared/PageHeader";
import { FEATURED_PROJECTS } from "@/data/featured-projects";
import { useProject } from "@/hooks/useProjects";

export const Route = createFileRoute("/projects/$slug")({
	component: ProjectDetail,
	errorComponent: ErrorPage,
});

const LANG_COLORS = [
	"#3178c6",
	"#f1e05a",
	"#3572a5",
	"#e34c26",
	"#563d7c",
	"#00add8",
	"#b07219",
	"#dea584",
	"#89e051",
	"#438eff",
];

function ProjectDetail() {
	const { slug } = Route.useParams();
	const { data, isFetching } = useProject(slug);

	// The saved list may not have a new project yet, so wait for the latest one.
	if (!data && isFetching) {
		return (
			<div>
				<div className="h-48 animate-pulse bg-primary/10" />
				<section className="section">
					<Container>
						<div className="space-y-6 animate-pulse">
							<div className="h-4 w-32 bg-muted" />
							<div className="h-8 w-64 bg-muted" />
							<div className="h-32 bg-muted" />
						</div>
					</Container>
				</section>
			</div>
		);
	}

	if (!data) return <NotFound />;

	const project = data.data;
	const a = project.attributes;

	const [owner, repo] = project.id.split("/");
	const name =
		FEATURED_PROJECTS.find(({ id }) => id === project.id)?.name ?? a.title;

	const pushedDate = a.last_pushed_at
		? new Date(a.last_pushed_at).toLocaleDateString("en-GB", {
				day: "numeric",
				month: "short",
				year: "numeric",
			})
		: null;

	return (
		<div>
			<PageHeader title={name} />

			<section className="section">
				<Container>
					<Link
						to="/projects"
						className="-mt-3 mb-9 inline-flex min-h-11 items-center gap-2 font-ibm-plex-mono text-sm text-primary-strong hover:underline"
					>
						<ArrowLeft size={16} />
						Back to Projects
					</Link>

					<div className="flex flex-col lg:flex-row gap-16">
						{/* Main content */}
						<div className="min-w-0 flex-1 flex flex-col gap-8">
							<div className="flex items-center gap-3">
								<ProjectLogo project={a} />
								{a.is_external && <ExternalBadge />}
								<StatusBadge status={a.status} />
							</div>

							<ExternalProjectNotice project={a} />

							<div>
								<h2 className="type-heading text-dirt-color mb-4">
									About This Project
								</h2>
								<p className="type-lead max-w-3xl text-text-primary">
									{a.long_description || a.description}
								</p>
							</div>

							{a.readme && (
								<ProjectReadme
									owner={owner}
									repo={repo}
									defaultBranch={a.default_branch}
									markdown={a.readme}
								/>
							)}

							{a.tags.length > 0 && (
								<div>
									<h3 className="type-subheading text-dirt-color mb-4">
										Tech Stack
									</h3>
									<div className="flex flex-wrap gap-2">
										{a.tags.map((tag) => (
											<Badge key={tag}>{tag}</Badge>
										))}
									</div>
								</div>
							)}
						</div>

						{/* Sidebar */}
						<div className="min-w-0 lg:w-80 shrink-0 flex flex-col gap-6">
							<div className="bg-secondary text-white p-6 md:p-8 flex flex-col gap-6">
								<h3 className="type-card">Project Stats</h3>

								<div className="grid grid-cols-2 gap-4">
									<div className="flex items-center gap-2">
										<Star size={16} className="opacity-70 shrink-0" />
										<div>
											<p className="type-card">
												{a.github_stars.toLocaleString()}
											</p>
											<p className="type-small text-white/85">Stars</p>
										</div>
									</div>
									<div className="flex items-center gap-2">
										<GitFork size={16} className="opacity-70 shrink-0" />
										<div>
											<p className="type-card">
												{a.github_forks.toLocaleString()}
											</p>
											<p className="type-small text-white/85">Forks</p>
										</div>
									</div>
									<div className="flex items-center gap-2">
										<Users size={16} className="opacity-70 shrink-0" />
										<div>
											<p className="type-card">
												{a.contributors_count.toLocaleString()}
											</p>
											<p className="type-small text-white/85">Contributors</p>
										</div>
									</div>
									<div className="flex items-center gap-2">
										<AlertCircle size={16} className="opacity-70 shrink-0" />
										<div>
											<p className="type-card">
												{a.open_issues_count.toLocaleString()}
											</p>
											<p className="type-small text-white/85">Open Issues</p>
										</div>
									</div>
								</div>

								{a.license && (
									<div className="flex items-center gap-2">
										<Scale size={14} className="shrink-0" />
										<span className="font-ibm-plex-mono text-sm">
											{a.license}
										</span>
									</div>
								)}

								{pushedDate && (
									<p className="type-small text-white/85">
										Last pushed {pushedDate}
									</p>
								)}

								<OSSButton
									href={a.github_url}
									icon={false}
									variant="light"
									size="small"
									className="w-full"
								>
									<ExternalLink size={16} />
									View Repository
								</OSSButton>

								{a.homepage_url && (
									<OSSButton
										href={a.homepage_url}
										icon={false}
										variant="outlineLight"
										size="small"
										className="w-full"
									>
										<Globe size={16} />
										Visit Homepage
									</OSSButton>
								)}
							</div>

							{a.language_breakdown.length > 0 && (
								<div className={cardClass}>
									<h3 className="type-card text-dirt-color">Languages</h3>
									<div className="flex h-3 w-full overflow-hidden">
										{a.language_breakdown.map((lang, i) => (
											<div
												key={lang.name}
												style={{
													width: `${lang.percentage}%`,
													backgroundColor: LANG_COLORS[i % LANG_COLORS.length],
												}}
												title={`${lang.name} ${lang.percentage}%`}
											/>
										))}
									</div>
									<div className="flex flex-col gap-2">
										{a.language_breakdown.map((lang, i) => (
											<span
												key={lang.name}
												className="flex items-center gap-1.5 font-ibm-plex-mono text-sm text-text-primary"
											>
												<span
													className="inline-block w-2.5 h-2.5 rounded-full shrink-0"
													style={{
														backgroundColor:
															LANG_COLORS[i % LANG_COLORS.length],
													}}
												/>
												{lang.name}
												<span className="ml-auto">{lang.percentage}%</span>
											</span>
										))}
									</div>
								</div>
							)}

							{a.contributors.length > 0 && (
								<div className={cardClass}>
									<h3 className="type-card text-dirt-color">Contributors</h3>
									<ul className="flex flex-col gap-4">
										{a.contributors.map((c) => (
											<li key={c.login}>
												<a
													href={c.html_url}
													target="_blank"
													rel="noopener noreferrer"
													className="flex items-center gap-3 group"
												>
													<img
														src={c.avatar_url}
														alt={c.login}
														className="w-10 h-10 rounded-full object-cover border border-border"
													/>
													<div className="flex-1 min-w-0">
														<p className="font-ibm-plex-mono text-sm font-semibold text-dirt-color group-hover:text-primary-strong transition-colors truncate">
															{c.login}
														</p>
														<p className="type-small text-text-primary">
															{c.contributions.toLocaleString()} contributions
														</p>
													</div>
												</a>
											</li>
										))}
									</ul>
								</div>
							)}

							<div className={cardClass}>
								<h3 className="type-card text-dirt-color">
									Want to Contribute?
								</h3>
								<p className="type-body text-text-primary">
									Check the contribution guidance in the repository and help
									build open source solutions for Africa.
								</p>
								<OSSButton href={a.github_url} variant="outline" size="small">
									Contribution Guide
								</OSSButton>
							</div>
						</div>
					</div>
				</Container>
			</section>
		</div>
	);
}
