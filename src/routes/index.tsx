import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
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
	const [filmOpen, setFilmOpen] = useState(false);

	function watchFilm() {
		setFilmOpen(true);
		const reducedMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		document.getElementById("video-reveal-section")?.scrollIntoView({
			behavior: reducedMotion ? "instant" : "smooth",
		});
	}

	return (
		<>
			<HeroSection onWatchFilm={watchFilm} />
			<WhatWeDo />
			<Projects />
			<VideoRevealSection open={filmOpen} onOpenChange={setFilmOpen} />
			<GetInvolved />
			<LatestEvent />
			<PartnersCollaborators />
		</>
	);
}
