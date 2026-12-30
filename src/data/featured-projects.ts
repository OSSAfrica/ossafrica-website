// Our main projects, in the order they are shown. The first is the big one on
// the home page. A project's docs, examples and installers belong to it, so list
// them under `related`. Any other project we have is shown after these.
export interface FeaturedProject {
	/** The project's id on the Projects page: owner/repository. */
	id: string;
	name: string;
	/** What it is, in one short sentence. */
	summary: string;
	/** Who or what it is for. */
	kind: "Security" | "Education" | "Productivity";
	/** Commands to try it, copied from its README. Shown for the first project. */
	commands?: string[];
	/** Other repositories that are part of it. */
	related?: { id: string; label: string }[];
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
	{
		id: "OSSAfrica/skillguard",
		name: "SkillGuard",
		summary:
			"Scans AI agent skills for prompt injection, risky commands and supply chain risks before you trust them.",
		kind: "Security",
		commands: [
			"brew install ossafrica/skillguard/skillguard",
			"skillguard scan ./my-skills",
		],
		related: [
			{ id: "OSSAfrica/homebrew-skillguard", label: "Homebrew installer" },
		],
	},
	{
		id: "OSSAfrica/bvault-js",
		name: "bVault-js",
		summary: "A library that encrypts data in the browser.",
		kind: "Security",
		related: [
			{ id: "OSSAfrica/bvault-js-docs", label: "Docs" },
			{ id: "OSSAfrica/bvault-js-examples", label: "Examples" },
		],
	},
	{
		id: "OSSAfrica/funkwiz",
		name: "Funkwiz",
		summary: "Live classroom quizzes that you host yourself.",
		kind: "Education",
	},
	{
		id: "OSSAfrica/kofa-deck",
		name: "Kofa Deck",
		summary: "A presentation studio for slides that move. It works offline.",
		kind: "Productivity",
	},
];
