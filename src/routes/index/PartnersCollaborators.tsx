import AutoScroll from "embla-carousel-auto-scroll";
import claudeLogo from "@/assets/partners/claude.png";
import googleLogo from "@/assets/partners/google.png";
import microsoftLogo from "@/assets/partners/microsoft.png";
import openaiLogo from "@/assets/partners/openai.png";
import openssfLogo from "@/assets/partners/openssf.png";
import Container from "@/components/primitives/Container";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
} from "@/components/ui/carousel";

interface Partner {
	id: string;
	name: string;
	logo: string;
}

export default function PartnersCollaborators() {
	// TODO: Replace with API call
	const partners: Partner[] = [
		{ id: "1", name: "Claude", logo: claudeLogo },
		{ id: "2", name: "Google", logo: googleLogo },
		{ id: "3", name: "Microsoft", logo: microsoftLogo },
		{ id: "4", name: "OpenAI", logo: openaiLogo },
		{ id: "5", name: "OpenSSF", logo: openssfLogo },
		{ id: "6", name: "OpenSSF", logo: openssfLogo },
		{ id: "7", name: "OpenSSF", logo: openssfLogo },
		{ id: "8", name: "OpenSSF", logo: openssfLogo },
	];

	return (
		<section className="py-10 pb-30">
			<Container>
				<h2 className="font-ibm-plex-mono text-3xl md:text-4xl font-medium text-collab-heading-color mb-15">
					Our Partners &{" "}
					<span className="text-white bg-collab-heading-color px-2 py-0">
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
				className="w-full min-h-[5rem]"
			>
				<CarouselContent className="items-center">
					{partners.map((partner) => (
						<CarouselItem
							key={partner.id}
							className="basis-1/2 md:basis-1/4 lg:basis-1/6 pl-10"
						>
							<div className="flex justify-center items-center h-20 grayscale brightness-70 hover:grayscale-0 hover:brightness-100 transition-all duration-300">
								<img
									src={partner.logo}
									alt={`${partner.name} logo`}
									className="max-h-full max-w-full object-contain"
								/>
							</div>
						</CarouselItem>
					))}
				</CarouselContent>
			</Carousel>
		</section>
	);
}
