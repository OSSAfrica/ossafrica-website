import Container from "@/components/primitives/Container";

export default function MissionVision() {
	return (
		<section className="py-16 md:py-24 bg-background">
			<Container>
				<div className="flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-border">
					{/* Mission */}
					<div className="flex flex-col gap-6 md:w-1/2 md:pr-12 lg:pr-20 pb-12 md:pb-0">
						<h2 className="font-ibm-plex-mono text-3xl md:text-4xl font-medium text-dirt-color leading-tight">
							Our Mission
						</h2>
						<p className="font-inter text-base md:text-lg lg:text-xl text-text-primary leading-relaxed">
							We are dedicated to fostering collaboration, education, and
							innovation in open source software and cybersecurity throughout
							Africa. Our goal is to empower African developers, security
							professionals, and enthusiasts to contribute to and benefit from
							the global open source ecosystem.
						</p>
					</div>

					{/* Vision */}
					<div className="flex flex-col gap-6 md:w-1/2 md:pl-12 lg:pl-20 pt-12 md:pt-0">
						<h2 className="font-ibm-plex-mono text-3xl md:text-4xl font-medium text-dirt-color leading-tight">
							Our Vision
						</h2>
						<p className="font-inter text-base md:text-lg lg:text-xl text-text-primary leading-relaxed">
							We are dedicated to fostering collaboration, education, and
							innovation in open source software and cybersecurity throughout
							Africa. Our goal is to empower African developers, security
							professionals, and enthusiasts to contribute to and benefit from
							the global open source ecosystem.
						</p>
					</div>
				</div>
			</Container>
		</section>
	);
}
