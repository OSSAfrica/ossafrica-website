// People shown in the Team page (/team), in this order.
//
// To add someone:
//   1. Ask them first. Their name, photo and link become public.
//   2. Save a square photo in src/assets/team/, named after them in kebab-case.
//      No photo? Leave it out and their initials show instead.
//   3. Add an entry to TEAM and run `pnpm test`.
import aaronWillDjaba from "@/assets/team/aaron-will-djaba.jpg";
import lawrenceTettehQuao from "@/assets/team/lawrence-tetteh-quao.jpg";
import princeOforhAsiedu from "@/assets/team/prince-oforh-asiedu.jpg";
import sethMensah from "@/assets/team/seth-mensah.jpg";

export interface TeamMember {
	name: string;
	/** What they do at OSSAfrica. */
	role: string;
	/** GitHub username. */
	github: string;
	/** LinkedIn username, the part after linkedin.com/in/. */
	linkedin?: string;
	/** X username, without the @. */
	x?: string;
	/** Their own website (https). */
	website?: string;
	/** Imported square photo from src/assets/team/. */
	photo?: string;
}

export const TEAM: TeamMember[] = [
	{
		name: "Prince Oforh Asiedu",
		role: "Co-Founder | Operations Lead",
		github: "PrinceAsiedu",
		linkedin: "princeoforhasiedu",
		x: "iamprinceasiedu",
		photo: princeOforhAsiedu,
	},
	{
		name: "Seth Mensah",
		role: "Co-Founder | Engineering Lead",
		github: "iamcerebrocerberus",
		linkedin: "cerebrocerberus",
		x: "cerebrocerberus",
		website: "https://cerebrocerberus.com",
		photo: sethMensah,
	},
	{
		name: "Aaron Will Djaba",
		role: "Co-Founder | Security Lead",
		github: "kurtiz",
		linkedin: "aaron-will-djaba-424b7a184",
		x: "aaronwilldjaba",
		website: "https://iamaaronwilldjaba.me",
		photo: aaronWillDjaba,
	},
	{
		name: "Lawrence Tetteh Quao",
		role: "Design Lead",
		github: "larryQuao",
		linkedin: "lawrence-quao-0579912b2",
		website: "https://lawrencequao.vercel.app",
		photo: lawrenceTettehQuao,
	},
];

/** First and last initials, shown when someone has no photo. */
export function initials(name: string): string {
	const words = name.trim().split(/\s+/);
	const last = words.length > 1 ? words[words.length - 1] : "";
	return `${words[0].charAt(0)}${last.charAt(0)}`.toUpperCase();
}
