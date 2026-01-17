import { useEffect, useState } from "react";
import communityImage1 from "@/assets/community/images/image-1.jpg";
import communityImage2 from "@/assets/community/images/image-2.jpg";
import communityImage3 from "@/assets/community/images/image-3.jpg";

export default function WhatWeAre() {
	const [currentImageIndex, setCurrentImageIndex] = useState(0);
	const images = [communityImage1, communityImage2, communityImage3];

	useEffect(() => {
		const interval = setInterval(() => {
			setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
		}, 10000); // Change image every 4 seconds

		return () => clearInterval(interval);
	}, [images.length]);

	const [activeItem, setActiveItem] = useState<number>(0);

	const accordionItems = [
		{
			title: "Pan-African Community",
			content:
				"Open Source & Security Africa (OSSAfrica) is a pan-African community of communities focused on advancing open-source collaboration and secure development practices across the continent.",
		},
		{
			title: "Our Mission",
			content:
				"We foster collaboration, education, and advocacy by connecting contributors, community leaders, and practitioners, enabling knowledge sharing and collective action around open source and security. Our aim is to empower people across Africa to participate meaningfully in the global open-source ecosystem while addressing real challenges within local contexts.",
		},
		{
			title: "Driving Impact",
			content:
				"Through community building, education and awareness, cross-community collaboration, and advocacy, OSSAfrica creates space for learning, contribution, and long-term impact across Africa.",
		},
	];

	const ACCORDION_DURATION = 10000; // 12 seconds per item

	// Auto-advance accordion
	useEffect(() => {
		const interval = setInterval(() => {
			setActiveItem((prev) => (prev + 1) % accordionItems.length);
		}, ACCORDION_DURATION);
		return () => clearInterval(interval);
	}, []);

	return (
		<section className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-start pt-2 pb-10">
			<div className="lg:w-2/5 flex flex-col gap-8 lg:min-h-[600px] justify-center">
				<h2 className="font-ibm-plex-mono text-5xl md:text-6xl text-collab-heading-color font-medium mb-2">
					What is{" "}
					<span className="inline-block text-white bg-collab-heading-color px-2 py-0 mt-2">
						OSSAfrica?
					</span>
				</h2>

				<div className="flex flex-col">
					{accordionItems.map((item, index) => (
						<button
							key={item.title}
							type="button"
							onClick={() => setActiveItem(index)}
							className={`w-full text-left relative py-6 cursor-pointer group transition-all duration-300 border-b ${
								activeItem === index
									? "opacity-100 border-transparent"
									: "opacity-60 hover:opacity-80 border-border"
							}`}
						>
							<h3 className="font-ibm-plex-mono text-xl font-medium mb-3 flex items-center justify-between">
								{item.title}
							</h3>
							<div
								className={`font-inter text-muted-foreground overflow-hidden transition-all duration-500 ease-in-out ${
									activeItem === index
										? "h-48 opacity-100 mt-2"
										: "h-0 opacity-0"
								}`}
							>
								<p className="leading-relaxed">{item.content}</p>
							</div>

							{/* Progress Bar for Active Item */}
							{activeItem === index && (
								<div className="absolute bottom-0 left-0 w-full h-[2px] bg-border overflow-hidden">
									<div 
										className="h-full bg-collab-heading-color w-full origin-left animate-progress" 
										style={{ animationDuration: `${ACCORDION_DURATION}ms` }}
									/>
								</div>
							)}
						</button>
					))}
				</div>
			</div>

			<div className="w-full lg:w-3/5 relative lg:sticky lg:top-32 self-start shadow-2xl aspect-4/3 lg:aspect-auto lg:h-[600px]">
				{/* Ghost image to maintain aspect ratio */}
				<img
					src={images[0]}
					alt="Spacer"
					className="w-full h-full invisible relative z-0 object-cover"
				/>
				{images.map((image, index) => (
					<img
						key={image}
						src={image}
						alt={`OSSAfrica Community ${index + 1}`}
						className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 z-10 ${
							index === currentImageIndex ? "opacity-100" : "opacity-0"
						}`}
					/>
				))}
			</div>
		</section>
	);
}
