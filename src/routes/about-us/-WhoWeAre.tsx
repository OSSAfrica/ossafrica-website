// import { Play } from "lucide-react";
// import { useState } from "react";
// import communityImage2 from "@/assets/community/images/image-2.jpg";

import Container from "@/components/primitives/Container";
import Highlight from "@/components/primitives/Highlight";
import OSSButton from "@/components/primitives/OSSButton";

export default function WhoWeAre() {
	// const [isPlaying, setIsPlaying] = useState(false);
	// const videoId = "EdbWL9yeP9Y";

	return (
		<section className="section">
			<Container>
				<div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
					{/* Left - text content */}
					<div className="flex w-full flex-col gap-8">
						<h2 className="type-heading text-dirt-color">
							Who <Highlight>We Are</Highlight>
						</h2>

						<div className="type-lead flex max-w-4xl flex-col gap-4 text-text-primary">
							<p>
								OSSAfrica (Open Source and Security Africa) is a pan-African
								community focused on advancing open source collaboration and
								secure software practices.
							</p>
							<p>
								OSSAfrica is dedicated to advancing open-source software and
								secure development practices on the continent. We believe in the
								power of collaboration, knowledge sharing, and building
								technology solutions that address real African challenges.
							</p>
						</div>

						{/* Charter card */}
						<div className="bg-secondary text-white p-6 md:p-8 flex flex-col gap-4">
							<h3 className="type-subheading">Our Charter</h3>
							<p className="type-lead text-white/85">
								The mission of the OSSAfrica is to inspire and enable the
								community to secure the open source software we all depend on.
							</p>
							<OSSButton
								href="https://github.com/OSSAfrica/Governance/blob/main/CHARTER.md"
								variant="light"
								size="small"
							>
								Check Our OSSAfrica Charter
							</OSSButton>
						</div>
					</div>

					{/* Right - video thumbnail */}
					{/* <div className="lg:w-1/2 relative aspect-4/3 lg:aspect-auto lg:h-[600px] lg:sticky lg:top-32 self-start shadow-2xl overflow-hidden group">
						<img
							src={communityImage2}
							alt="OSSAfrica community members collaborating"
							className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
						/>
						<div className="absolute inset-0 bg-black/30" />

						{!isPlaying && (
							<button
								type="button"
								onClick={() => setIsPlaying(true)}
								aria-label="Play video"
								className="absolute inset-0 flex items-center justify-center"
							>
								<span className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/20 backdrop-blur-sm border border-white/40 flex items-center justify-center hover:bg-white/30 transition-colors">
									<Play className="w-7 h-7 md:w-9 md:h-9 text-white fill-current ml-1" />
								</span>
							</button>
						)}

						{isPlaying && (
							<iframe
								className="absolute inset-0 w-full h-full"
								src={`https://www.youtube.com/embed/${videoId}?autoplay=1&controls=1&rel=0&modestbranding=1`}
								allow="autoplay; encrypted-media"
								allowFullScreen
								title="OSSAfrica Video"
							/>
						)}
					</div> */}
				</div>
			</Container>
		</section>
	);
}
