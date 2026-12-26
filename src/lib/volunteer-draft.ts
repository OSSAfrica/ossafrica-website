// The unfinished application, kept for this browser tab only so a refresh does
// not lose it. The two agreements are left out: people give those when sending.
import { VOLUNTEER_TEAMS } from "@/data/volunteer";
import { VOLUNTEER_ROLES } from "@/lib/volunteer-application";

export interface VolunteerDraft {
	id: string;
	team: string;
	role: string;
	hours: string;
	fullName: string;
	email: string;
	country: string;
	discord: string;
	experience: string;
	background: string;
	linkedin: string;
	github: string;
	links: { key: number; value: string }[];
}

export type TextField = Exclude<keyof VolunteerDraft, "links">;

export const UNDECIDED = "Not sure yet";
const KEY = "volunteer-draft";

const emptyDraft = (): VolunteerDraft => ({
	id: crypto.randomUUID(),
	team: "",
	role: "",
	hours: "",
	fullName: "",
	email: "",
	country: "",
	discord: "",
	experience: "",
	background: "",
	linkedin: "",
	github: "",
	links: [],
});

export function teamOf(role: string): string {
	if (role === UNDECIDED) return UNDECIDED;
	return (
		VOLUNTEER_TEAMS.find((team) => team.roles.some((r) => r.title === role))
			?.name ?? ""
	);
}

/** Restores the saved draft. A role from the page's link replaces the saved one. */
export function loadDraft(linkedRole?: string): VolunteerDraft {
	const draft = emptyDraft();
	try {
		const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "{}");
		for (const field of Object.keys(draft) as (keyof VolunteerDraft)[]) {
			if (field === "links") {
				if (Array.isArray(saved.links))
					draft.links = saved.links
						.filter((link: unknown) => typeof link === "string")
						.map((value: string, key: number) => ({ key, value }));
			} else if (typeof saved[field] === "string") draft[field] = saved[field];
		}
	} catch {
		// Storage is blocked or unreadable, so start empty.
	}
	if (linkedRole && VOLUNTEER_ROLES.includes(linkedRole)) {
		draft.role = linkedRole;
		draft.team = teamOf(linkedRole);
	}
	return draft;
}

export function saveDraft(draft: VolunteerDraft) {
	try {
		sessionStorage.setItem(
			KEY,
			JSON.stringify({ ...draft, links: draft.links.map((l) => l.value) }),
		);
	} catch {
		// The form still works without saving.
	}
}

export function clearDraft() {
	try {
		sessionStorage.removeItem(KEY);
	} catch {
		// Nothing was saved.
	}
}
