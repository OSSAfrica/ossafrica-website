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

	return (
		<section className="flex flex-col-reverse lg:flex-row gap-10 items-start">
			<div className="lg:w-2/5">
				<h2 className="font-ibm-plex-mono text-3xl lg:text-4xl text-collab-heading-color font-bold mb-5">
					What is OSSAfrica
				</h2>
				<div className="font-inter text-muted-foreground space-y-4 text-xl">
					<p>
						We are a pan-African community focused on advancing open source
						collaboration and secure software practices
					</p>
					<p>
						We are dedicated to advancing open-source software and secure
						development practices on the continent. We believe in the power of
						collaboration, knowledge sharing, and building technology solutions
						that address real African challenges.
					</p>
				</div>
			</div>
			<div className="w-full lg:w-3/5 relative overflow-hidden">
				{/* Ghost image to maintain aspect ratio */}
				<img
					src={images[0]}
					alt="Spacer"
					className="w-full h-auto invisible relative z-0"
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