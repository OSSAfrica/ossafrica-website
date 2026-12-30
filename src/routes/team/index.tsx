import { createFileRoute } from "@tanstack/react-router";
import { BsGithub, BsGlobe2, BsLinkedin, BsTwitterX } from "react-icons/bs";
import Container from "@/components/primitives/Container";
import Highlight from "@/components/primitives/Highlight";
import LinkList from "@/components/primitives/LinkList";
import Section from "@/components/primitives/Section";
import PageHeader from "@/components/shared/PageHeader";
import { ADINKRA } from "@/data/adinkra";
import { initials, TEAM, type TeamMember } from "@/data/team";

export const Route = createFileRoute("/team/")({
	component: TeamPage,
});

function memberLinks({ github, linkedin, x, website }: TeamMember) {
	return [
		{ label: "GitHub", href: `https://github.com/${github}`, Icon: BsGithub },
		linkedin && {
			label: "LinkedIn",
			href: `https://www.linkedin.com/in/${linkedin}`,
			Icon: BsLinkedin,
		},
		x && { label: "X", href: `https://x.com/${x}`, Icon: BsTwitterX },
		website && { label: "Website", href: website, Icon: BsGlobe2 },
	].filter((link) => !!link);
}

function TeamCard({ member }: { member: TeamMember }) {
	return (
		<li className="group flex flex-col border border-input bg-white transition-colors duration-200 hover:border-primary-strong sm:max-lg:flex-row">
			<div className="flex shrink-0 sm:max-lg:w-72">
				<div className="aspect-square min-w-0 flex-1">
					{member.photo ? (
						<img
							src={member.photo}
							alt=""
							width={400}
							height={400}
							loading="lazy"
							className="size-full object-cover"
						/>
					) : (
						<div
							aria-hidden="true"
							className="type-title grid size-full place-content-center bg-footer-ossafrica text-primary-strong"
						>
							{initials(member.name)}
						</div>
					)}
				</div>
				<div aria-hidden="true" className="woven-band w-8 shrink-0 lg:w-10" />
			</div>

			<div className="flex flex-1 flex-col items-start px-6 pb-6 sm:max-lg:justify-center sm:max-lg:pt-6">
				{/* The name plate overlaps the photo: from below, or from the side. */}
				<h2 className="type-subheading relative xl:text-base 2xl:text-xl -mt-6 bg-dirt-color px-3 py-1.5 text-balance text-white sm:max-lg:mt-0 sm:max-lg:-ml-14">
					{member.name}
				</h2>
				<div className="mt-4 overflow-hidden">
					{/* Shifted left so the divider is hidden when a part starts a line. */}
					<p className="type-body -ml-3.25 flex xl:text-sm 2xl:text-base flex-wrap gap-y-1 text-text-primary">
						{member.role.split(" | ").map((part) => (
							<span
								key={part}
								className="my-1 border-l border-primary px-3 leading-tight"
							>
								{part}
							</span>
						))}
					</p>
				</div>
				<ul className="-mx-3 -mb-3 flex flex-wrap pt-3 lg:mt-auto">
					{memberLinks(member).map(({ label, href, Icon }) => (
						<li key={label}>
							<a
								href={href}
								target="_blank"
								rel="noopener noreferrer"
								aria-label={`${member.name}: ${label}`}
								title={label}
								className="grid size-11 place-content-center text-nav-text transition-colors duration-200 hover:text-primary-strong"
							>
								<Icon className="size-5" aria-hidden="true" />
							</a>
						</li>
					))}
				</ul>
			</div>
		</li>
	);
}

function TeamPage() {
	return (
		<div>
			<PageHeader
				title={
					<>
						The <Highlight>Team</Highlight>
					</>
				}
				description="The people who lead OSSAfrica and keep its projects and community running."
				symbol={ADINKRA.crocodiles}
			/>

			<section className="section">
				<Container>
					<ul className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-4">
						{TEAM.map((member) => (
							<TeamCard key={member.github} member={member} />
						))}
					</ul>
				</Container>
			</section>

			<div className="[&>.section]:pt-0">
				<Section
					title="Work With Us"
					description="You don't need to be a developer."
				>
					<LinkList
						items={[
							{
								title: "Volunteer for a role",
								description:
									"Volunteers help run events, support members, and build our projects.",
								to: "/volunteer",
							},
							{
								title: "Contribute to a project",
								description:
									"Pick an open source project, then fix a bug, improve the docs, or review a pull request.",
								to: "/projects",
							},
						]}
					/>
				</Section>
			</div>
		</div>
	);
}
