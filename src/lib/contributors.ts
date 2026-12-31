import type { Contributor, ProjectResource } from "@/lib/projects";

/** Bots whose names don't end in "[bot]". */
const BOTS = new Set(["goreleaserbot"]);

/** Everyone who has contributed to our own projects, most active first. No bots. */
export function projectContributors(
	projects: ProjectResource[],
): Contributor[] {
	const people = new Map<string, Contributor>();
	for (const { attributes } of projects) {
		if (attributes.is_external) continue;
		for (const person of attributes.contributors) {
			if (person.login.endsWith("[bot]") || BOTS.has(person.login)) continue;
			const known = people.get(person.login);
			people.set(person.login, {
				...person,
				contributions: person.contributions + (known?.contributions ?? 0),
			});
		}
	}
	return [...people.values()].sort((a, b) => b.contributions - a.contributions);
}
