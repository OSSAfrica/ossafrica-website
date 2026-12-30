import Container from "@/components/primitives/Container";
import Highlight from "@/components/primitives/Highlight";

export default function WhoWeAre() {
	return (
		<section className="section">
			<Container className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
				<h2 className="type-heading text-dirt-color lg:col-span-4">
					Who <Highlight>We Are</Highlight>
				</h2>
				<div className="flex max-w-4xl flex-col gap-6 lg:col-span-8">
					<p className="type-subheading text-pretty text-dirt-color">
						OSSAfrica (Open Source and Security Africa) is a{" "}
						<span className="whitespace-nowrap">pan-African</span> community
						focused on advancing open source collaboration and secure software
						practices.
					</p>
					<p className="type-lead text-pretty text-text-primary">
						OSSAfrica is dedicated to advancing open-source software and secure
						development practices on the continent. We believe in the power of
						collaboration, knowledge sharing, and building technology solutions
						that address real African challenges.
					</p>
				</div>
			</Container>
		</section>
	);
}
