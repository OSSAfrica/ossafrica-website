import Container from "@/components/primitives/Container";

export default function MissionVision() {
	return (
		<section className="py-16 md:py-24 bg-background md:px-6 lg:px-12">
			<Container>
				<div className="flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-border">
					{/* Mission */}
					<div className="flex flex-col gap-6 md:w-1/2 md:pr-12 lg:pr-20 pb-12 md:pb-0">
						<h2 className="font-ibm-plex-mono text-3xl md:text-4xl font-medium text-dirt-color leading-tight">
							Our Mission
						</h2>
						<p className="font-inter text-base md:text-lg lg:text-xl text-text-primary leading-relaxed">
							To build a safer, more collaborative open source ecosystem across
							Africa by empowering individuals and communities with the
							knowledge, tools, and connections they need to contribute
							meaningfully to global open source security.
						</p>
					</div>

					{/* Vision */}
					<div className="flex flex-col gap-6 md:w-1/2 md:pl-12 lg:pl-20 pt-12 md:pt-0">
						<h2 className="font-ibm-plex-mono text-3xl md:text-4xl font-medium text-dirt-color leading-tight">
							Our Vision
						</h2>
						<p className="font-inter text-base md:text-lg lg:text-xl text-text-primary leading-relaxed">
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
