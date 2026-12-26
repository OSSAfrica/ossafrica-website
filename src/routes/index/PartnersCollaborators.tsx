import AutoScroll from "embla-carousel-auto-scroll";
import Container from "@/components/primitives/Container";
import Highlight from "@/components/primitives/Highlight";
import SectionHeading from "@/components/primitives/SectionHeading";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
} from "@/components/ui/carousel";
import { PARTNERS, type Partner } from "@/data/partners";

/** The carousel shows 4 logos at a time on wide screens; fewer don't need to scroll. */
const CAROUSEL_MIN = 5;

function PartnerLogo({ partner }: { partner: Partner }) {
	return (
		<a
			href={partner.url}
			target="_blank"
			rel="noopener noreferrer"
			className="flex justify-center items-center h-28 md:h-36 transition-opacity duration-300 hover:opacity-80"
		>
			<img
				src={partner.logo}
				alt={`${partner.name} logo`}
				className="max-h-full max-w-64 md:max-w-96 object-contain outline-none"
			/>
		</a>
	);
}

export default function PartnersCollaborators() {
	if (!PARTNERS.length) return null;

	return (
		<section className="section">
			<Container>
				<SectionHeading
					title={
						<>
							Our Partners & <Highlight>Collaborators</Highlight>
						</>
					}
				/>
				{PARTNERS.length < CAROUSEL_MIN && (
					<ul className="flex flex-wrap items-center gap-x-16 gap-y-8">
						{PARTNERS.map((partner) => (
							<li key={partner.name}>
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
					className="w-full min-h-28 md:min-h-36"
				>
					<CarouselContent className="items-center">
						{PARTNERS.map((partner) => (
							<CarouselItem
								key={partner.name}
								className="basis-2/3 md:basis-1/3 lg:basis-1/4 pl-10"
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
