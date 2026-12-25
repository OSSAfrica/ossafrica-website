import { createFileRoute, Link } from "@tanstack/react-router";
import Container from "@/components/primitives/Container";
import OSSButton from "@/components/primitives/OSSButton";
import PageHeader from "@/components/shared/PageHeader";
import {
	VOLUNTEER_APPLICATIONS_OPEN,
	VOLUNTEER_STEPS,
	VOLUNTEER_TEAMS,
} from "@/data/volunteer";

export const Route = createFileRoute("/volunteer/")({
	component: VolunteerPage,
});

const DISCORD_URL = "https://discord.gg/PfqjfXxYzh";

const BENEFITS = [
	"Practical experience on public work you can point to",
	"A network of contributors and security practitioners across Africa",
];

function ApplyCta() {
	const buttonClass =
		"bg-dirt-color text-white px-6 py-3 hover:bg-dirt-color/90 text-sm w-fit";

	// Always shown in development so the form can be worked on.
	if (!VOLUNTEER_APPLICATIONS_OPEN && !import.meta.env.DEV) {
		return (
			<div className="flex flex-col gap-4">
				<p className="font-inter text-text-primary">
					Applications aren't open right now. Join our Discord to hear when they
					are.
				</p>
				<OSSButton
					href={DISCORD_URL}
					rel="noopener noreferrer"
					className={buttonClass}
				>
					Join Discord
				</OSSButton>
			</div>
		);
	}

	return (
		<div className="flex flex-col gap-3">
			<OSSButton to="/volunteer/apply" className={buttonClass}>
				Apply to Volunteer
			</OSSButton>
			<p className="font-inter text-sm text-text-primary">
				Takes about two minutes.
			</p>
		</div>
	);
}

function VolunteerPage() {
	return (
		<div>
			<PageHeader
				className="md:px-6 lg:px-12"
				title={
					<>
						<span className="text-dirt-color">Volunteer </span>
						<span className="bg-dirt-color text-white px-3 py-1 inline-block mt-2">
							With Us
						</span>
					</>
				}
			/>

			<section className="pt-16 md:pt-24 md:px-6 lg:px-12">
				<Container>
					<p className="font-inter text-lg text-text-primary mb-8 max-w-2xl">
						OSSAfrica is growing open source and software security across
						Africa, and volunteers help make that happen. Pick a role, tell us
						how much time you have, and help us build it.
					</p>
					<ApplyCta />
				</Container>
			</section>

			<section className="py-16 md:py-24 md:px-6 lg:px-12">
				<Container>
					<h2 className="font-ibm-plex-mono text-4xl md:text-5xl font-medium text-dirt-color mb-4">
						Roles
					</h2>
					<p className="font-inter text-lg text-text-primary mb-12 max-w-2xl">
						You don't need to be a developer to help. If you're not sure where
						you fit, we'll work it out together.
					</p>
					<div className="space-y-12">
						{VOLUNTEER_TEAMS.map((team) => (
							<div key={team.name}>
								<h3 className="font-ibm-plex-mono text-2xl font-medium text-dirt-color mb-6">
									{team.name}
								</h3>
								<ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
									{team.roles.map((role) => (
										<li
											key={role.title}
											className="bg-white border border-[#E5E5E5] p-6"
										>
											<h4 className="font-ibm-plex-mono text-lg font-bold text-dirt-color mb-2">
												{role.title}
											</h4>
											<p className="font-inter text-sm text-[#666666] leading-relaxed">
												{role.description}
											</p>
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</Container>
			</section>

			<section className="py-16 md:py-24 md:px-6 lg:px-12 bg-primary/10">
				<Container className="grid grid-cols-1 lg:grid-cols-2 gap-12">
					<div>
						<h2 className="font-ibm-plex-mono text-3xl md:text-4xl font-medium text-dirt-color mb-6">
							What you'll get
						</h2>
						<ul className="list-disc pl-5 space-y-3 font-inter text-text-primary">
							{BENEFITS.map((benefit) => (
								<li key={benefit}>{benefit}</li>
							))}
						</ul>
					</div>
					<div>
						<h2 className="font-ibm-plex-mono text-3xl md:text-4xl font-medium text-dirt-color mb-6">
							What happens next
						</h2>
						<ol className="space-y-5">
							{VOLUNTEER_STEPS.map((step, index) => (
								<li key={step.title} className="flex gap-4">
									<span
										aria-hidden="true"
										className="font-ibm-plex-mono font-bold text-dirt-color"
									>
										{index + 1}.
									</span>
									<div>
										<h3 className="font-ibm-plex-mono font-bold text-dirt-color">
											{step.title}
										</h3>
										<p className="font-inter text-text-primary">
											{step.description}
										</p>
									</div>
								</li>
							))}
						</ol>
					</div>
				</Container>
			</section>

			<section className="py-16 md:py-24 md:px-6 lg:px-12">
				<Container>
					<h2 className="font-ibm-plex-mono text-3xl md:text-4xl font-medium text-dirt-color mb-4">
						Ready to help?
					</h2>
					<p className="font-inter text-text-primary mb-8 max-w-2xl">
						Volunteer roles are unpaid, and all volunteers follow our{" "}
						<Link
							to="/code-of-conduct"
							className="text-dirt-color underline underline-offset-2 hover:text-primary transition-colors"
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
