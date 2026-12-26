import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Card, { cardClass } from "@/components/primitives/Card";
import Container from "@/components/primitives/Container";
import Highlight from "@/components/primitives/Highlight";
import OSSButton from "@/components/primitives/OSSButton";
import SectionHeading from "@/components/primitives/SectionHeading";
import JoinButtons from "@/components/shared/JoinButtons";
import PageHeader from "@/components/shared/PageHeader";
import { VOLUNTEER_STEPS, VOLUNTEER_TEAMS } from "@/data/volunteer";
import { cn } from "@/lib/utils";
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
		<div className="flex flex-col gap-3">
			<OSSButton to="/volunteer/apply">Apply to Volunteer</OSSButton>
			<p className="type-small text-text-primary">Takes about two minutes.</p>
		</div>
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
			/>

			<section className="section">
				<Container>
					<p className="type-lead text-text-primary mb-8 max-w-2xl">
						OSSAfrica is growing open source and software security across
						Africa, and volunteers help make that happen. There are two ways to
						get involved.
					</p>
					<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
						<Card>
							<h2 className="type-subheading text-dirt-color">
								Volunteer for a role
							</h2>
							<p className="type-body flex-1 text-text-primary">
								Join one of our teams and help run events, support members, or
								create content.
							</p>
							<ApplyCta />
						</Card>
						<Card>
							<h2 className="type-subheading text-dirt-color">
								Contribute to a project
							</h2>
							<p className="type-body flex-1 text-text-primary">
								Pick an open source project, then fix a bug, improve the docs,
								or review a pull request. You don't need to apply.
							</p>
							<OSSButton to="/projects" variant="outline">
								Browse Projects
							</OSSButton>
						</Card>
					</div>
				</Container>
			</section>

			<section className="section pt-0">
				<Container>
					<SectionHeading
						title={
							<>
								Volunteer <Highlight>Roles</Highlight>
							</>
						}
						description="You don't need to be a developer to help. If you're not sure where you fit, we'll work it out together."
					/>
					<div className="space-y-12">
						{VOLUNTEER_TEAMS.map((team) => (
							<div key={team.name}>
								<h3 className="type-subheading text-dirt-color mb-6">
									{team.name}
								</h3>
								<ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
									{team.roles.map((role) => (
										<li
											key={role.title}
											className={cn(cardClass, "gap-2 [--card-art-scale:0.65]")}
										>
											<h4 className="type-card text-dirt-color">
												{role.title}
											</h4>
											<p className="type-body flex-1 text-text-primary">
												{role.description}
											</p>
											{canApply && (
												<Link
													to="/volunteer/apply"
													search={{ role: role.title }}
													aria-label={`Apply for ${role.title}`}
													className="inline-flex min-h-11 w-fit items-center gap-2 font-ibm-plex-mono text-sm font-bold text-primary-strong hover:underline"
												>
													Apply
													<ArrowUpRight size={16} aria-hidden="true" />
												</Link>
											)}
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</Container>
			</section>

			<section className="section bg-primary/10">
				<Container className="grid grid-cols-1 lg:grid-cols-2 gap-12">
					<div>
						<h2 className="type-heading text-dirt-color mb-6">
							What <Highlight>You'll Get</Highlight>
						</h2>
						<ul className="list-disc pl-5 space-y-3 type-body text-text-primary">
							{BENEFITS.map((benefit) => (
								<li key={benefit}>{benefit}</li>
							))}
						</ul>
					</div>
					<div>
						<h2 className="type-heading text-dirt-color mb-6">
							What <Highlight>Happens Next</Highlight>
						</h2>
						<ol className="space-y-5">
							{VOLUNTEER_STEPS.map((step, index) => (
								<li key={step.title} className="flex gap-4">
									<span
										aria-hidden="true"
										className="type-card text-dirt-color"
									>
										{index + 1}.
									</span>
									<div>
										<h3 className="type-card text-dirt-color">{step.title}</h3>
										<p className="type-body text-text-primary">
											{step.description}
										</p>
									</div>
								</li>
							))}
						</ol>
					</div>
				</Container>
			</section>

			<section className="section">
				<Container>
					<h2 className="type-heading text-dirt-color mb-4">
						Ready to <Highlight>Help?</Highlight>
					</h2>
					<p className="type-body text-text-primary mb-8 max-w-2xl">
						Volunteer roles are unpaid, and all volunteers follow our{" "}
						<Link
							to="/code-of-conduct"
							className="text-dirt-color underline underline-offset-2 hover:text-primary-strong transition-colors"
						>
							Code of Conduct
						</Link>
						.
					</p>
					<ApplyCta />
				</Container>
			</section>
		</div>
	);
}
