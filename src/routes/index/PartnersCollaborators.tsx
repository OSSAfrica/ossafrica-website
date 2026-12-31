import Container from "@/components/primitives/Container";
import { PARTNERS } from "@/data/partners";

export default function PartnersCollaborators() {
	if (!PARTNERS.length) return null;

	return (
		<section className="section pt-0 md:pt-0">
			<Container className="flex flex-col gap-x-16 gap-y-8 md:flex-row md:items-center">
				<h2 className="type-card text-dirt-color">Partners & Collaborators</h2>
				<ul className="flex flex-wrap items-center gap-x-8 gap-y-6 md:gap-x-12">
					{PARTNERS.map((partner) => (
						<li key={partner.name}>
							<a
								href={partner.url}
								target="_blank"
								rel="noopener noreferrer"
								className="block transition-opacity duration-200 hover:opacity-70"
							>
								<img
									src={partner.logo}
									alt={partner.name}
									className="h-12 w-auto max-w-56 object-contain md:h-20"
								/>
							</a>
						</li>
					))}
				</ul>
			</Container>
		</section>
	);
}
