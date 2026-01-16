import { createFileRoute } from "@tanstack/react-router";
import HeroSection from "@/routes/index/HeroSection";
import PartnersCollaborators from "@/routes/index/PartnersCollaborators";
import Container from "@/components/primitives/Container";
import OSSAfricaLogo from "@/assets/images/ossafrica-logo.png";

export const Route = createFileRoute("/")({
	component: Homepage,
});

export default function Homepage() {
	return (
		<>
			<div className="lg:min-h-screen relative overflow-x-hidden  py-15">
				{/* Transparent Background Logo */}
				<div
					className="absolute inset-0 z-0 bg-size-[90%] md:bg-size-[50%] bg-top md:bg-right bg-no-repeat opacity-20 pointer-events-none"
					style={{ backgroundImage: `url(${OSSAfricaLogo})` }}
				/>

				{/* Content */}
				<div className="relative z-10">
					<Container>
						<HeroSection />
					</Container>
				</div>
			</div>
			<PartnersCollaborators />
		</>
	);
}
