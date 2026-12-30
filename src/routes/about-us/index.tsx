import { createFileRoute, Link } from "@tanstack/react-router";
import Container from "@/components/primitives/Container";
import Highlight from "@/components/primitives/Highlight";
import OSSButton from "@/components/primitives/OSSButton";
import Section from "@/components/primitives/Section";
import PageHeader from "@/components/shared/PageHeader";
import { ADINKRA } from "@/data/adinkra";
import { TEAM } from "@/data/team";

export const Route = createFileRoute("/about-us/")({
	component: AboutPage,
});

const STATEMENTS = [
	{
		title: "Our Mission",
		text: "To build a safer, more collaborative open source ecosystem across Africa by empowering individuals and communities with the knowledge, tools, and connections they need to contribute meaningfully to global open source security.",
	},
	{
		title: "Our Vision",
		text: "A future where Africa is not just a consumer of open source technology but an active, secure, and influential contributor to it and an ecosystem where the next generation of African developers build with confidence, collaboration, and security at the core.",
	},
];

const VALUES = [
	{
		title: "Open by Default",
		text: "Transparency and open collaboration are core to how we build trust, share knowledge, and grow sustainable open source projects.",
	},
	{
		title: "Secure by Design",
		text: "Security is foundational. We encourage responsible practices, privacy awareness, and proactive risk mitigation.",
	},
	{
		title: "Community First",
		text: "We prioritize people over projects, fostering an inclusive, respectful, and welcoming environment for all contributors.",
	},
];

function AboutPage() {
	return (
		<div>
			<PageHeader
				title={
					<>
						About <Highlight>Us</Highlight>
					</>
				}
				description="OSSAfrica (Open Source and Security Africa) is a pan-African community focused on advancing open source collaboration and secure software practices."
				symbol={ADINKRA.sankofa}
			/>

			<Section title="Who We Are">
				<p className="type-subheading text-pretty text-dirt-color">
					OSSAfrica is dedicated to advancing open-source software and secure
					development practices on the continent. We believe in the power of
					collaboration, knowledge sharing, and building technology solutions
					that address real African challenges.
				</p>
			</Section>

			<section className="section pt-0">
				<Container className="grid gap-x-6 gap-y-12 lg:grid-cols-2">
					{STATEMENTS.map(({ title, text }) => (
						<div key={title} className="border-t-2 border-primary pt-6">
							<h2 className="type-heading text-dirt-color">{title}</h2>
							<p className="type-lead mt-4 max-w-xl text-pretty text-text-primary">
								{text}
							</p>
						</div>
					))}
				</Container>
			</section>

			<Section
				tone="dark"
				title="Our Values"
				description="These values shape how OSSAfrica collaborates, builds open technologies, and promotes secure software practices across Africa."
			>
				<ul>
					{VALUES.map(({ title, text }) => (
						<li
							key={title}
							className="grid gap-x-6 gap-y-2 border-t border-white/25 py-8 last:border-b md:grid-cols-[2fr_3fr]"
						>
							<h3 className="type-subheading">{title}</h3>
							<p className="type-body text-white/85">{text}</p>
						</li>
					))}
				</ul>
			</Section>

			<Section
				title="Our Team"
				description="Meet the people who lead OSSAfrica and keep its projects and community running."
				action={
					<OSSButton to="/team" variant="outline" icon={false}>
						Meet the Team
					</OSSButton>
				}
			>
				<ul className="grid grid-cols-2 gap-6 md:grid-cols-4">
					{TEAM.map(({ name, github, photo }) => (
						<li key={github}>
							<Link to="/team" className="group block">
								{photo && (
									<img
										src={photo}
										alt=""
										width={400}
										height={400}
										loading="lazy"
										className="aspect-square w-full object-cover"
									/>
								)}
								<span className="type-body mt-3 block font-semibold text-dirt-color group-hover:text-primary-strong">
									{name}
								</span>
							</Link>
						</li>
					))}
				</ul>
			</Section>
		</div>
	);
}
