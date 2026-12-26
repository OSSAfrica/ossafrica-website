// Content for the /volunteer pages.
//
// Vite reads this when it builds the site. Missing or non-true values keep the
// applications closed and point people to Discord.
export const VOLUNTEER_APPLICATIONS_OPEN =
	import.meta.env.VITE_VOLUNTEER_APPLICATIONS_OPEN?.trim().toLowerCase() ===
	"true";

/** Where applicants can ask for help or for their details to be deleted. */
export const VOLUNTEER_CONTACT_EMAIL = "hello@ossafrica.org";

export const VOLUNTEER_STEPS = [
	{
		title: "Apply",
		description: "Fill in a short form. It takes about two minutes.",
	},
	{
		title: "Hear from us",
		description: "We review your application and reply by email.",
	},
	{
		title: "Get started",
		description: "We introduce you to your team and agree on a first task.",
	},
];

export interface VolunteerRole {
	title: string;
	description: string;
}

export interface VolunteerTeam {
	name: string;
	roles: VolunteerRole[];
}

export const VOLUNTEER_TEAMS: VolunteerTeam[] = [
	{
		name: "Events",
		roles: [
			{
				title: "Event Organiser",
				description:
					"Plan meetups, workshops, and hackathons from start to finish.",
			},
			{
				title: "Speaker Coordinator",
				description: "Find, brief, and follow up with speakers.",
			},
			{
				title: "Event Host or Moderator",
				description: "Run live sessions and Q&A.",
			},
			{
				title: "City or Country Lead",
				description: "Organise meetups where you live.",
			},
		],
	},
	{
		name: "Community",
		roles: [
			{
				title: "Community Moderator",
				description:
					"Welcome members, answer questions, and uphold the Code of Conduct on Discord and WhatsApp.",
			},
			{
				title: "Mentorship Coordinator",
				description: "Match mentors with mentees and check in on them.",
			},
			{
				title: "Campus Ambassador",
				description: "Represent OSSAfrica at your university.",
			},
		],
	},
	{
		name: "Projects & Engineering",
		roles: [
			{
				title: "Project Maintainer",
				description:
					"Triage issues, review pull requests, and handle releases.",
			},
			{
				title: "Contributor Guide",
				description:
					"Label beginner issues and help people make their first pull request.",
			},
			{
				title: "Website Developer",
				description: "Maintain this website and its API.",
			},
			{
				title: "Documentation Writer",
				description: "Improve READMEs, setup guides, and tutorials.",
			},
		],
	},
	{
		name: "Security",
		roles: [
			{
				title: "Security Reviewer",
				description: "Review project code and dependencies.",
			},
			{
				title: "Security Educator",
				description: "Run workshops and write practical guides.",
			},
		],
	},
	{
		name: "Content & Design",
		roles: [
			{
				title: "Social Media and Content Lead",
				description:
					"Plan and publish posts, event recaps, and member stories.",
			},
			{
				title: "Graphic Designer",
				description: "Make event flyers, social graphics, and slides.",
			},
			{
				title: "Video Editor",
				description: "Turn event recordings into full videos and short clips.",
			},
			{
				title: "Translator",
				description:
					"Translate our content into languages such as French, Arabic, Portuguese, or Swahili.",
			},
		],
	},
	{
		name: "Partnerships & Operations",
		roles: [
			{
				title: "Partnerships Lead",
				description:
					"Build relationships with sponsors, universities, and other communities.",
			},
			{
				title: "Grant Writer",
				description: "Find and apply for funding.",
			},
			{
				title: "Volunteer Coordinator",
				description:
					"Review applications, welcome new volunteers, and follow up with them.",
			},
		],
	},
];
