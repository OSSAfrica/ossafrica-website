import { GitBranch, LockKeyhole, Users } from "lucide-react";
import { IconCard } from "@/components/primitives/Card";
import Container from "@/components/primitives/Container";
import Highlight from "@/components/primitives/Highlight";
import SectionHeading from "@/components/primitives/SectionHeading";

const VALUES = [
	{
		Icon: GitBranch,
		title: "Open by Default",
		description:
			"Transparency and open collaboration are core to how we build trust, share knowledge, and grow sustainable open source projects.",
	},
	{
		Icon: LockKeyhole,
		title: "Secure by Design",
		description:
			"Security is foundational. We encourage responsible practices, privacy awareness, and proactive risk mitigation.",
	},
	{
		Icon: Users,
		title: "Community First",
		description:
			"We prioritize people over projects, fostering an inclusive, respectful, and welcoming environment for all contributors.",
	},
];

export default function OurValues() {
	return (
		<section className="section bg-secondary text-white">
			<Container>
				<SectionHeading
					tone="dark"
					title={
						<>
							Our <Highlight tone="dark">Values</Highlight>
						</>
					}
					description="These values shape how OSSAfrica collaborates, builds open technologies, and promotes secure software practices across Africa."
				/>
				<div className="grid grid-cols-1 gap-6 md:grid-cols-3">
					{VALUES.map((value) => (
						<IconCard key={value.title} {...value} />
					))}
				</div>
			</Container>
		</section>
	);
}
