import { EVENTS_DATA } from "../data/events.ts";
import { FEATURED_PROJECTS } from "../data/featured-projects.ts";
import snapshot from "../data/projects-snapshot.json" with { type: "json" };

export const SITE_URL = "https://ossafrica.org";
export const OG_IMAGE_VERSION = "5";
export interface SocialPage {
	path: string;
	key: string;
	title: string;
	description: string;
	category: string;
	headline: string;
	caption: string;
	cta: string;
	theme: "light" | "dark" | "orange";
}

/** Our names for projects, which read better than their repository names. */
const projectNames = new Map(
	FEATURED_PROJECTS.flatMap((project) => [
		[project.id, project.name] as const,
		...(project.related ?? []).map(
			({ id, label }) => [id, `${project.name} ${label}`] as const,
		),
	]),
);
const projectSummaries = new Map(
	FEATURED_PROJECTS.map(({ id, summary }) => [id, summary]),
);

function projectPage(project: (typeof snapshot.data)[number]): SocialPage {
	const name = projectNames.get(project.id) ?? project.attributes.title;
	const summary =
		projectSummaries.get(project.id) || project.attributes.description;
	return {
		path: `/projects/${encodeURIComponent(project.id)}`,
		key: `project-${project.id.toLowerCase().replace(/[^a-z0-9.-]+/g, "-")}`,
		cta: "View project",
		title: `${name} | OSSAfrica Projects`,
		description: (
			summary ||
			`Explore ${name}, an open source project in the OSSAfrica community.`
		).slice(0, 200),
		category: project.attributes.is_external
			? "Community project"
			: "OSSAfrica project",
		headline: name,
		caption: summary || "Discover the code. Make a contribution.",
		theme: "orange",
	};
}

export const socialPages: SocialPage[] = [
	{
		path: "/",
		key: "home",
		cta: "Join the community",
		title: "OSSAfrica | Open Source & Security Africa",
		description:
			"A community growing open source and security across Africa. Discover projects, meet contributors, and build with us.",
		category: "Open Source & Security Africa",
		headline: "Open source.\nStronger security.\nBuilt in Africa.",
		caption: "A community building what comes next.",
		theme: "light",
	},
	{
		path: "/about-us",
		key: "about",
		cta: "Meet OSSAfrica",
		title: "About Us | OSSAfrica",
		description:
			"Meet OSSAfrica: our mission, our values, and the people growing a culture of open collaboration and security across Africa.",
		category: "About OSSAfrica",
		headline: "African talent.\nShared purpose.\nGlobal impact.",
		caption: "Get to know the community behind the code.",
		theme: "light",
	},
	{
		path: "/team",
		key: "team",
		cta: "Meet the team",
		title: "The Team | OSSAfrica",
		description:
			"Meet the people who lead OSSAfrica and keep its open source projects and community running across Africa.",
		category: "The team",
		headline: "Meet the\npeople behind\nOSSAfrica.",
		caption: "The people leading the community.",
		theme: "light",
	},
	{
		path: "/projects",
		key: "projects",
		cta: "Explore projects",
		title: "Open Source Projects | OSSAfrica",
		description:
			"Explore open source projects from OSSAfrica and our wider community. Find useful tools, discover the code, and make your first contribution.",
		category: "Explore our projects",
		headline: "Real projects.\nOpen code.\nYour next contribution.",
		caption: "Discover what our community is building.",
		theme: "orange",
	},
	{
		path: "/community",
		key: "community",
		cta: "Join the community",
		title: "Join the Community | OSSAfrica",
		description:
			"Connect with developers, security practitioners, and open source contributors across Africa. Find your people and grow together with OSSAfrica.",
		category: "Our community",
		headline: "Find your people.\nBuild together.",
		caption: "Developers. Contributors. Security practitioners.",
		theme: "dark",
	},
	{
		path: "/volunteer",
		key: "volunteer",
		cta: "See the roles",
		title: "Volunteer With Us | OSSAfrica",
		description:
			"Help grow open source and security across Africa. Explore volunteer roles in events, community, projects, security, content, and operations.",
		category: "Volunteer with us",
		headline: "Give your time.\nGrow open source.",
		caption: "Roles for developers and non-developers.",
		theme: "orange",
	},
	{
		path: "/volunteer/apply",
		key: "volunteer-apply",
		cta: "Apply now",
		title: "Apply to Volunteer | OSSAfrica",
		description:
			"Apply to volunteer with OSSAfrica. Tell us which role interests you and how much time you have. It takes about two minutes.",
		category: "Volunteer with us",
		headline: "Apply to\nvolunteer.",
		caption: "It takes about two minutes.",
		theme: "orange",
	},
	{
		path: "/events",
		key: "events",
		cta: "Explore events",
		title: "Events & Conversations | OSSAfrica",
		description:
			"Explore OSSAfrica events and conversations about open source, security, and the communities shaping technology across Africa.",
		category: "Events & conversations",
		headline: "Good conversations.\nStronger connections.",
		caption: "Where open source and security come together.",
		theme: "dark",
	},
	{
		path: "/code-of-conduct",
		key: "code-of-conduct",
		cta: "Read our code",
		title: "Code of Conduct | OSSAfrica",
		description:
			"Our shared commitment to a welcoming, respectful, and inclusive OSSAfrica community. Read the expectations that guide how we work together.",
		category: "Our shared commitment",
		headline: "Open to everyone.\nRespect for all.",
		caption: "The foundation of a welcoming community.",
		theme: "light",
	},
	...snapshot.data.map(projectPage),
	...EVENTS_DATA.map(
		(event): SocialPage => ({
			path: `/events/${event.slug}`,
			key: `event-${event.slug}`,
			cta: "View event details",
			title: `${event.title} | OSSAfrica Events`,
			description: `An OSSAfrica conversation on open source and security. ${event.date}, ${event.time}. ${event.venue}.`,
			category: "OSSAfrica event",
			headline: event.title,
			caption: `${event.date}  /  ${event.time}  /  ${event.venue}`,
			theme: "dark",
		}),
	),
];

function normalizedPath(path: string): string {
	try {
		return decodeURIComponent(path).replace(/\/+$/, "") || "/";
	} catch {
		return "/";
	}
}

export function getSocialPage(pathname: string): SocialPage {
	const path = normalizedPath(pathname);
	const match = socialPages.find(
		(page) => normalizedPath(page.path).toLowerCase() === path.toLowerCase(),
	);
	if (match) return match;
	// Newly discovered projects can use the section preview until the next code deployment.
	const section = path.startsWith("/projects/")
		? "/projects"
		: path.startsWith("/events/")
			? "/events"
			: "/";
	return socialPages.find((page) => page.path === section) ?? socialPages[0];
}

export function socialMeta(page: SocialPage) {
	const image = `${SITE_URL}/og/${page.key}.png?v=${OG_IMAGE_VERSION}`;
	return [
		{ name: "description", content: page.description },
		{ property: "og:site_name", content: "OSSAfrica" },
		{ property: "og:type", content: "website" },
		{ property: "og:locale", content: "en_GB" },
		{ property: "og:title", content: page.title },
		{ property: "og:description", content: page.description },
		{ property: "og:url", content: `${SITE_URL}${page.path}` },
		{ property: "og:image", content: image },
		{ property: "og:image:secure_url", content: image },
		{ property: "og:image:type", content: "image/png" },
		{ property: "og:image:width", content: "1200" },
		{ property: "og:image:height", content: "630" },
		{
			property: "og:image:alt",
			content: `${page.headline.replace(/\n/g, " ")} | ${page.category}, with the OSSAfrica logo`,
		},
		{ name: "twitter:card", content: "summary_large_image" },
		{ name: "twitter:site", content: "@ossafrica_org" },
		{ name: "twitter:title", content: page.title },
		{ name: "twitter:description", content: page.description },
		{ name: "twitter:image", content: image },
		{
			name: "twitter:image:alt",
			content: `${page.headline.replace(/\n/g, " ")} | OSSAfrica`,
		},
	];
}

export function escapeHtml(value: string): string {
	return value.replace(
		/[&<>"']/g,
		(c) =>
			({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
				c
			] ?? c,
	);
}

export function socialHead(page: SocialPage): string {
	return [
		`<title>${escapeHtml(page.title)}</title>`,
		`<link rel="canonical" href="${SITE_URL}${escapeHtml(page.path)}" />`,
		...socialMeta(page).map(
			(meta) =>
				`<meta ${"property" in meta ? `property="${meta.property}"` : `name="${meta.name}"`} content="${escapeHtml(meta.content)}" />`,
		),
	].join("\n    ");
}
