import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import Highlight from "@/components/primitives/Highlight";
import LinkList from "@/components/primitives/LinkList";
import OSSButton from "@/components/primitives/OSSButton";
import Section from "@/components/primitives/Section";
import JoinButtons from "@/components/shared/JoinButtons";
import PageHeader from "@/components/shared/PageHeader";
import { ADINKRA } from "@/data/adinkra";
import {
	VOLUNTEER_STEPS,
	VOLUNTEER_TEAMS,
	type VolunteerRole,
} from "@/data/volunteer";
import { VOLUNTEER_APPLICATIONS_OPEN } from "@/lib/volunteer-config";

export const Route = createFileRoute("/volunteer/")({
	component: VolunteerPage,
});

const BENEFITS = [
	"Practical experience on public work you can point to",
	"A network of contributors and security practitioners across Africa",
];

// Always shown in development so the form can be worked on.
const canApply = VOLUNTEER_APPLICATIONS_OPEN || import.meta.env.DEV;

function ApplyCta() {
	if (!canApply) {
		return (
			<div className="flex flex-col gap-4">
				<p className="type-body text-text-primary">
					Applications aren't open right now. Join us on Discord or WhatsApp to
					hear when they are.
				</p>
				<JoinButtons />
			</div>
		);
	}

	return (
		<div className="flex flex-wrap items-center gap-x-4 gap-y-2">
			<OSSButton to="/volunteer/apply" icon={false}>
				Apply to Volunteer
			</OSSButton>
			<p className="type-small text-text-primary">Takes about two minutes.</p>
		</div>
	);
}

/** A role. While applications are open, the whole row opens the form for it. */
function RoleRow({ role }: { role: VolunteerRole }) {
	const rowClass =
		"group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-4 md:grid-cols-[3fr_5fr_auto]";
	const content = (
		<>
			<span className="type-card text-dirt-color group-hover:text-primary-strong">
				{role.title}
			</span>
			<span className="type-body col-start-1 text-text-primary md:col-start-2">
				{role.description}
			</span>
		</>
	);
	if (!canApply) return <div className={rowClass}>{content}</div>;
	return (
		<Link
			to="/volunteer/apply"
			search={{ role: role.title }}
			className={rowClass}
		>
			{content}
			<span className="col-start-2 row-span-2 row-start-1 inline-flex items-center gap-2 font-ibm-plex-mono text-sm font-bold text-primary-strong md:col-start-3 md:row-span-1">
				Apply
				<ArrowRight
					size={16}
					aria-hidden="true"
					className="transition-transform duration-200 group-hover:translate-x-1"
				/>
			</span>
		</Link>
	);
}

function VolunteerPage() {
	return (
		<div>
			<PageHeader
				title={
					<>
						Volunteer <Highlight>With Us</Highlight>
					</>
				}
				description="OSSAfrica is growing open source and software security across Africa, and volunteers help make that happen."
				action={<ApplyCta />}
				symbol={ADINKRA.warHorn}
			/>

			<Section
				title="Roles"
				description="You don't need to be a developer to help. If you're not sure where you fit, we'll work it out together."
			>
				<div className="flex flex-col gap-12">
					{VOLUNTEER_TEAMS.map((team) => (
						<div key={team.name}>
							<h3 className="type-subheading mb-4 text-dirt-color">
								{team.name}
							</h3>
							<ul>
								{team.roles.map((role) => (
									<li
										key={role.title}
										className="border-t border-input last:border-b"
									>
										<RoleRow role={role} />
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</Section>

			<Section
				tone="dark"
				title="How It Works"
				description="Volunteer roles are unpaid. This is what you get from it, and what happens after you apply."
			>
				<div className="grid gap-x-6 gap-y-12 md:grid-cols-2">
					<ol className="flex flex-col gap-6">
						{VOLUNTEER_STEPS.map((step, index) => (
							<li key={step.title} className="flex gap-4">
								<span aria-hidden="true" className="type-card text-primary">
									{index + 1}
								</span>
								<div>
									<h3 className="type-card">{step.title}</h3>
									<p className="type-body text-white/85">{step.description}</p>
								</div>
							</li>
						))}
					</ol>
					<div>
						<h3 className="type-card">What you'll get</h3>
						<ul className="type-body mt-2 flex list-disc flex-col gap-2 pl-5 text-white/85 marker:text-primary">
							{BENEFITS.map((benefit) => (
								<li key={benefit}>{benefit}</li>
							))}
						</ul>
					</div>
				</div>
			</Section>

			<Section title="Before You Apply">
				<LinkList
					items={[
						{
							title: "Read our Code of Conduct",
							description: "All volunteers follow it.",
							to: "/code-of-conduct",
						},
						{
							title: "Rather contribute to a project?",
							description:
								"Pick an open source project, then fix a bug, improve the docs, or review a pull request. You don't need to apply.",
							to: "/projects",
						},
					]}
				/>
			</Section>
		</div>
	);
}
