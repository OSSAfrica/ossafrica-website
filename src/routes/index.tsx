import { createFileRoute } from "@tanstack/react-router";
import GetInvolved from "@/routes/index/GetInvolved";
import HeroSection from "@/routes/index/HeroSection";
import LatestEvent from "@/routes/index/LatestEvent";
import PartnersCollaborators from "@/routes/index/PartnersCollaborators";
import Projects from "@/routes/index/Projects";
import VideoRevealSection from "@/routes/index/VideoRevealSection";
import WhatWeDo from "@/routes/index/WhatWeDo";

export const Route = createFileRoute("/")({
	component: Homepage,
});

function Homepage() {
	return (
		<>
			<HeroSection />
			<WhatWeDo />
			<Projects />
			<VideoRevealSection />
			<GetInvolved />
			<LatestEvent />
			<PartnersCollaborators />
		</>
	);
}
