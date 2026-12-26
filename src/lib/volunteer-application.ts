// Shared by the apply page and functions/api/volunteer.ts, so both enforce the
// same rules. Use relative imports: Cloudflare does not resolve the "@/" alias.
import { COUNTRIES } from "../data/countries.ts";
import { VOLUNTEER_TEAMS } from "../data/volunteer.ts";

export const VOLUNTEER_ROLES = [
	...VOLUNTEER_TEAMS.flatMap((team) => team.roles.map((role) => role.title)),
	"Not sure yet",
];

export const VOLUNTEER_HOURS = ["1-2 hours", "3-4 hours", "5 or more hours"];

export interface VolunteerApplication {
	/** Made once per form, so a retry does not add a second row. */
	id: string;
	fullName: string;
	email: string;
	country: string;
	role: string;
	hours: string;
	/** What they would like to help with. */
	experience: string;
	/** Relevant experience, if they gave any. */
	background: string;
	discord: string;
	linkedin: string;
	github: string;
	links: string[];
	adult: true;
	consent: true;
}

/** Extra links are numbered: link-0, link-1 and so on. */
export type VolunteerField =
	| Exclude<keyof VolunteerApplication, "id" | "links">
	| `link-${number}`;
export type VolunteerErrors = Partial<Record<VolunteerField, string>>;

export const MAX_EXTRA_LINKS = 5;
export const MAX_LINK_LENGTH = 300;

export const MAX_LENGTHS = {
	fullName: 100,
	email: 254,
	experience: 2000,
	background: 2000,
	discord: 60,
} as const;

/**
 * Returns a full https link, or null if it isn't one. Given a profile address,
 * it also accepts a bare username and rejects links to other sites.
 */
export function normalizeLink(value: string, profile?: string): string | null {
	const site = profile?.split("/")[0];
	if (profile && /^@?[\w-]+$/.test(value))
		return `https://${profile}/${value.replace("@", "")}`;
	try {
		const url = new URL(
			/^https?:\/\//i.test(value) ? value : `https://${value}`,
		);
		const host = url.hostname.replace(/^www\./, "");
		if (!/^[^.]+(\.[^.]+)+$/.test(host)) return null;
		if (
			site &&
			((host !== site && !host.endsWith(`.${site}`)) || url.pathname === "/")
		)
			return null;
		return url.href;
	} catch {
		return null;
	}
}

type Result =
	| { ok: true; application: VolunteerApplication }
	| { ok: false; errors: VolunteerErrors };

export function validateApplication(input: unknown): Result {
	const values = (
		input !== null && typeof input === "object" ? input : {}
	) as Record<string, unknown>;
	const text = (key: string) => {
		const value = values[key];
		return typeof value === "string" ? value.trim() : "";
	};
	const errors: VolunteerErrors = {};

	const application: VolunteerApplication = {
		id: text("id"),
		fullName: text("fullName"),
		email: text("email"),
		country: text("country"),
		role: text("role"),
		hours: text("hours"),
		experience: text("experience"),
		background: text("background"),
		discord: text("discord"),
		linkedin: text("linkedin"),
		github: text("github"),
		links: [],
		adult: true,
		consent: true,
	};

	if (!application.fullName) errors.fullName = "Enter your full name.";
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(application.email))
		errors.email = "Enter a valid email address, like name@example.com.";
	if (!COUNTRIES.includes(application.country))
		errors.country = "Choose your country from the list.";
	if (!VOLUNTEER_ROLES.includes(application.role))
		errors.role = "Choose a role from the list.";
	if (!VOLUNTEER_HOURS.includes(application.hours))
		errors.hours = "Choose how many hours you can give.";
	if (!application.experience)
		errors.experience = "Tell us what you'd like to help with.";
	if (values.adult !== true)
		errors.adult = "You must be 18 or older to volunteer.";
	if (values.consent !== true)
		errors.consent = "We need your agreement to review your application.";

	for (const [field, max] of Object.entries(MAX_LENGTHS) as [
		keyof typeof MAX_LENGTHS,
		number,
	][]) {
		if (application[field].length > max)
			errors[field] = `Keep this under ${max} characters.`;
	}

	function checkLink(
		field: VolunteerField,
		value: string,
		problem: string,
		profile?: string,
	) {
		const link =
			value.length <= MAX_LINK_LENGTH ? normalizeLink(value, profile) : null;
		if (!link) errors[field] = problem;
		return link ?? "";
	}
	if (application.linkedin)
		application.linkedin = checkLink(
			"linkedin",
			application.linkedin,
			"Enter a LinkedIn profile link or username.",
			"linkedin.com/in",
		);
	if (application.github)
		application.github = checkLink(
			"github",
			application.github,
			"Enter a GitHub profile link or username.",
			"github.com",
		);
	const links = Array.isArray(values.links) ? values.links : [];
	for (const [index, link] of links.slice(0, MAX_EXTRA_LINKS).entries()) {
		const value = typeof link === "string" ? link.trim() : "";
		if (value)
			application.links.push(
				checkLink(
					`link-${index}`,
					value,
					"Enter a full link, like https://example.com.",
				),
			);
	}

	return Object.keys(errors).length > 0
		? { ok: false, errors }
		: { ok: true, application };
}
