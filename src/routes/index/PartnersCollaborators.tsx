import AutoScroll from "embla-carousel-auto-scroll";
import Container from "@/components/primitives/Container";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
} from "@/components/ui/carousel";
import { usePartners } from "@/hooks/usePartners";

export default function PartnersCollaborators() {
	const { data, isLoading } = usePartners();
	const partners = data?.data || [];

	if (isLoading) return null; // Or a loading skeleton
	if (!partners.length) return null;

	return (
		<section className="py-12 md:py-16 pb-16 md:pb-24">
			<Container>
				<h2 className="font-ibm-plex-mono text-5xl md:text-6xl lg:text-7xl font-medium text-dirt-color mb-15">
					Our Partners &{" "}
					<span className="text-white bg-dirt-color px-2 py-0">
						Collaborators
					</span>
				</h2>
			</Container>
			<Carousel
				opts={{
					loop: true,
					dragFree: true,
				}}
				plugins={[
					AutoScroll({
						speed: 1, // Adjust speed as needed
						stopOnInteraction: false,
						stopOnMouseEnter: true,
					}),
				]}
				className="w-full min-h-20"
			>
				<CarouselContent className="items-center">
					{partners.map((partner) => (
						<CarouselItem
							key={partner.id}
							className="basis-1/2 md:basis-1/4 lg:basis-1/6 pl-10"
						>
							<a
								href={partner.attributes.website_url}
								target="_blank"
								rel="noopener noreferrer"
								className="flex justify-center items-center h-20 grayscale brightness-70 hover:grayscale-0 hover:brightness-100 transition-all duration-300"
							>
								<img
									src={partner.attributes.logo}
									alt={`${partner.attributes.name} logo`}
									className="max-h-full max-w-full object-contain"
								/>
							</a>
						</CarouselItem>
					))}
				</CarouselContent>
			</Carousel>
		</section>
	);
}
