import AutoScroll from "embla-carousel-auto-scroll";
import Container from "@/components/primitives/Container";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
} from "@/components/ui/carousel";
import { PARTNERS, type Partner } from "@/data/partners";

/** The carousel shows 6 logos at a time on wide screens; fewer don't need to scroll. */
const CAROUSEL_MIN = 7;

function PartnerLogo({ partner }: { partner: Partner }) {
	return (
		<a
			href={partner.url}
			target="_blank"
			rel="noopener noreferrer"
			className="flex justify-center items-center h-20 grayscale brightness-70 hover:grayscale-0 hover:brightness-100 transition-[filter] duration-300"
		>
			<img
				src={partner.logo}
				alt={`${partner.name} logo`}
				className="max-h-full max-w-full object-contain outline-none"
			/>
		</a>
	);
}

export default function PartnersCollaborators() {
	if (!PARTNERS.length) return null;

	return (
		<section className="py-12 md:py-16 pb-16 md:pb-24">
			<Container>
				<h2 className="font-ibm-plex-mono text-3xl md:text-4xl font-medium text-dirt-color mb-15">
					Our Partners &{" "}
					<span className="text-white bg-dirt-color px-2 py-0">
						Collaborators
					</span>
				</h2>
				{PARTNERS.length < CAROUSEL_MIN && (
					<ul className="flex flex-wrap items-center gap-x-16 gap-y-8">
						{PARTNERS.map((partner) => (
							<li key={partner.name} className="w-40 md:w-56">
								<PartnerLogo partner={partner} />
							</li>
						))}
					</ul>
				)}
			</Container>
			{PARTNERS.length >= CAROUSEL_MIN && (
				<Carousel
					opts={{ loop: true, dragFree: true }}
					plugins={[
						AutoScroll({
							speed: 1,
							stopOnInteraction: false,
							stopOnMouseEnter: true,
						}),
					]}
					className="w-full min-h-20"
				>
					<CarouselContent className="items-center">
						{PARTNERS.map((partner) => (
							<CarouselItem
								key={partner.name}
								className="basis-1/2 md:basis-1/4 lg:basis-1/6 pl-10"
							>
								<PartnerLogo partner={partner} />
							</CarouselItem>
						))}
					</CarouselContent>
				</Carousel>
			)}
		</section>
	);
}
