import { createFileRoute } from "@tanstack/react-router";
import { Github, Linkedin, Twitter } from "lucide-react";
import Container from "@/components/primitives/Container";
import PageHeader from "@/components/shared/PageHeader";

export const Route = createFileRoute("/team/")({
	component: TeamPage,
});

interface TeamMember {
	name: string;
	role: string;
	bio: string;
	photo?: string;
	socials: {
		github?: string;
		linkedin?: string;
		twitter?: string;
	};
}

const CO_FOUNDERS: TeamMember[] = [
	{
		name: "Kwame Asante",
		role: "Co-Founder & Executive Director",
		bio: "Open source advocate and security researcher with 10+ years building developer communities across West Africa. Previously led engineering at two Accra-based startups.",
		socials: {
			github: "kwameasante",
			linkedin: "kwameasante",
			twitter: "kwameasante",
		},
	},
	{
		name: "Amara Diallo",
		role: "Co-Founder & CTO",
		bio: "Full-stack engineer and InfoSec professional. Passionate about making security education accessible to African developers. Speaker at OWASP and AfricaHackon.",
		socials: {
			github: "amaradiallo",
			linkedin: "amaradiallo",
			twitter: "amaradiallo",
		},
	},
	{
		name: "Fatima Al-Rashid",
		role: "Co-Founder & Head of Community",
		bio: "Community builder and open source contributor from Cairo. Has grown tech communities across North and East Africa, with a focus on inclusive participation.",
		socials: { github: "fatimarashid", linkedin: "fatimarashid" },
	},
];

const CORE_TEAM: TeamMember[] = [
	{
		name: "Chidi Okonkwo",
		role: "DevOps & Infrastructure Lead",
		bio: "Cloud-native engineer focused on building resilient, open infrastructure for African tech projects.",
		socials: { github: "chidiokonkwo", linkedin: "chidiokonkwo" },
	},
	{
		name: "Aisha Mwangi",
		role: "Frontend Engineer",
		bio: "UI/UX-focused developer building accessible, performant web experiences. Based in Nairobi.",
		socials: { github: "aishamwangi", twitter: "aishamwangi" },
	},
	{
		name: "Tendai Moyo",
		role: "Security Engineer",
		bio: "Penetration tester and secure code reviewer. Runs the OSSAfrica CTF programme and mentors junior security researchers.",
		socials: {
			github: "tendaimoyo",
			linkedin: "tendaimoyo",
			twitter: "tendaimoyo",
		},
	},
	{
		name: "Seun Adeyemi",
		role: "Events & Partnerships",
		bio: "Organiser behind several OSSAfrica summits and meetups. Connects the community with sponsors, venues, and collaborators.",
		socials: { linkedin: "seunadeyemi", twitter: "seunadeyemi" },
	},
	{
		name: "Nadia Osei",
		role: "Content & Communications",
		bio: "Technical writer and community storyteller. Manages the OSSAfrica blog, newsletter, and social presence.",
		socials: { linkedin: "nadiaosei", twitter: "nadiaosei" },
	},
	{
		name: "Emeka Eze",
		role: "Backend Engineer",
		bio: "API and systems engineer with a focus on scalable, secure backend architectures for African-built products.",
		socials: { github: "emekaeze", linkedin: "emekaeze" },
	},
	{
		name: "Zainab Hassan",
		role: "Security Researcher",
		bio: "Vulnerability researcher and bug bounty hunter. Contributes to open source security tooling and runs workshops on responsible disclosure.",
		socials: { github: "zainabhassan", twitter: "zainabhassan" },
	},
	{
		name: "Kofi Mensah",
		role: "Community Manager",
		bio: "Keeps the OSSAfrica Discord and community spaces thriving. Onboards new members and coordinates chapter leads across the continent.",
		socials: { linkedin: "kofimensah", twitter: "kofimensah" },
	},
	{
		name: "Lena Nakamura",
		role: "Design Lead",
		bio: "Product designer crafting the visual identity and user experience of OSSAfrica's platforms and events.",
		socials: { linkedin: "lenankamura", twitter: "lenankamura" },
	},
	{
		name: "Yusuf Balogun",
		role: "Mobile Engineer",
		bio: "Cross-platform mobile developer building offline-first tools for communities with limited connectivity.",
		socials: { github: "yusufbalogun", linkedin: "yusufbalogun" },
	},
];

function MemberCard({ member }: { member: TeamMember }) {
	const avatarUrl =
		member.photo ??
		`https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=d47e53&color=fff&size=400`;

	return (
		<div className="bg-white border border-[#E5E5E5] flex flex-col">
			<img
				src={avatarUrl}
				alt={member.name}
				className="w-full aspect-square object-cover bg-primary/10"
			/>
			<div className="p-6 flex flex-col gap-3 flex-1">
				<div>
					<h3 className="font-ibm-plex-mono font-bold text-dirt-color text-lg">
						{member.name}
					</h3>
					<p className="font-ibm-plex-mono text-sm text-primary mt-0.5">
						{member.role}
					</p>
				</div>
				<p className="font-inter text-sm text-[#666666] leading-relaxed flex-1">
					{member.bio}
				</p>
				<div className="flex gap-3 mt-auto pt-2">
					{member.socials.github && (
						<a
							href={`https://github.com/${member.socials.github}`}
							target="_blank"
							rel="noreferrer"
							aria-label="GitHub"
							className="text-[#666] hover:text-primary transition-colors"
						>
							<Github size={18} />
						</a>
					)}
					{member.socials.linkedin && (
						<a
							href={`https://linkedin.com/in/${member.socials.linkedin}`}
							target="_blank"
							rel="noreferrer"
							aria-label="LinkedIn"
							className="text-[#666] hover:text-primary transition-colors"
						>
							<Linkedin size={18} />
						</a>
					)}
					{member.socials.twitter && (
						<a
							href={`https://twitter.com/${member.socials.twitter}`}
							target="_blank"
							rel="noreferrer"
							aria-label="X / Twitter"
							className="text-[#666] hover:text-primary transition-colors"
						>
							<Twitter size={18} />
						</a>
					)}
				</div>
			</div>
		</div>
	);
}

export default function TeamPage() {
	return (
		<div>
			<PageHeader
				title={
					<>
						<span className="text-dirt-color">Meet the </span>
						<span className="bg-dirt-color text-white px-3 py-1 inline-block mt-2">
							Team
						</span>
					</>
				}
			/>

			<section className="py-16 md:py-24">
				<Container>
					{/* Co-founders */}
					<div className="mb-20">
						<h2 className="font-ibm-plex-mono text-3xl md:text-4xl font-medium text-dirt-color mb-2">
							Co-Founders
						</h2>
						<p className="font-inter text-lg text-text-primary mb-10 max-w-2xl">
							The people who started it all.
						</p>
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
							{CO_FOUNDERS.map((member) => (
								<MemberCard key={member.name} member={member} />
							))}
						</div>
					</div>

					{/* Core Team */}
					<div>
						<h2 className="font-ibm-plex-mono text-3xl md:text-4xl font-medium text-dirt-color mb-2">
							Core Team
						</h2>
						<p className="font-inter text-lg text-text-primary mb-10 max-w-2xl">
							The people keeping things running.
						</p>
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
							{CORE_TEAM.map((member) => (
								<MemberCard key={member.name} member={member} />
							))}
						</div>
					</div>
				</Container>
			</section>
		</div>
	);
}
