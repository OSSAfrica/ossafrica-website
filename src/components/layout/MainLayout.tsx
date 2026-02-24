import { Outlet } from "@tanstack/react-router";
import Header from "@/components/layout/Header";
import Container from "@/components/primitives/Container";
import Footer from "@/components/layout/Footer";
import DevelopmentBanner from "@/components/layout/DevelopmentBanner";
import { useEffect, useState } from "react";
import Contributors from "@/routes/index/Contributors";

export default function MainLayout() {
	const [isHeaderVisible, setIsHeaderVisible] = useState(true);

	useEffect(() => {
		const observer = new IntersectionObserver(
			([entry]) => {
				// Hide header when video section is intersecting (visible)
				setIsHeaderVisible(!entry.isIntersecting);
			},
			{
				threshold: 0.3, // Trigger when 30% of the video section is visible
			},
		);

		const videoSection = document.getElementById("video-reveal-section");
		if (videoSection) {
			observer.observe(videoSection);
		}

		return () => {
			if (videoSection) {
				observer.unobserve(videoSection);
			}
		};
	}, []);

	return (
		<div className="">
			<DevelopmentBanner />
			<div
				className={`sticky top-0 z-50 pt-3 pb-3 border-b border-border/10 bg-background transition-transform duration-300 ease-in-out ${
					isHeaderVisible ? "translate-y-0" : "-translate-y-full"
				}`}
			>
				<Container>
					<Header />
				</Container>
			</div>
			<main>
				<Outlet />
			</main>
			<Footer />
		</div>
	);
}
