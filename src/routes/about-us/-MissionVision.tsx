import Container from "@/components/primitives/Container";
import Highlight from "@/components/primitives/Highlight";

export default function MissionVision() {
	return (
		<section className="section pt-0">
			<Container>
				<div className="flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-border">
					{/* Mission */}
					<div className="flex flex-col gap-4 md:w-1/2 md:pr-12 lg:pr-20 pb-12 md:pb-0">
						<h2 className="type-heading text-dirt-color">
							Our <Highlight>Mission</Highlight>
						</h2>
						<p className="type-lead text-text-primary">
							To build a safer, more collaborative open source ecosystem across
							Africa by empowering individuals and communities with the
							knowledge, tools, and connections they need to contribute
							meaningfully to global open source security.
						</p>
					</div>

					{/* Vision */}
					<div className="flex flex-col gap-4 md:w-1/2 md:pl-12 lg:pl-20 pt-12 md:pt-0">
						<h2 className="type-heading text-dirt-color">
							Our <Highlight>Vision</Highlight>
						</h2>
						<p className="type-lead text-text-primary">
							A future where Africa is not just a consumer of open source
							technology but an active, secure, and influential contributor to
							it and an ecosystem where the next generation of African
							developers build with confidence, collaboration, and security at
							the core.
						</p>
					</div>
				</div>
			</Container>
		</section>
	);
}
