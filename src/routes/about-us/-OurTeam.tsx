import Container from "@/components/primitives/Container";
import Highlight from "@/components/primitives/Highlight";
import OSSButton from "@/components/primitives/OSSButton";

/** Points to the team page. */
export default function OurTeam() {
	return (
		<section className="section">
			<Container>
				<h2 className="type-heading mb-4 text-dirt-color">
					Our <Highlight>Team</Highlight>
				</h2>
				<p className="type-lead mb-8 max-w-2xl text-text-primary">
					Meet the people who lead OSSAfrica and keep its projects and community
					running.
				</p>
				<OSSButton to="/team">Meet the Team</OSSButton>
			</Container>
		</section>
	);
}
