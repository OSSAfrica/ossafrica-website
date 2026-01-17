import { Play, X } from "lucide-react";
import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function VideoRevealSection() {
	const [isPlaying, setIsPlaying] = useState(false);
	const containerRef = useRef<HTMLDivElement>(null);

	const { scrollYProgress } = useScroll({
		target: containerRef,
		offset: ["start end", "end end"],
	});

	// Three phases: expand (0-0.3), stay full (0.3-0.7), shrink back (0.7-1.0)
	const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.85, 1, 1, 0.85]);
	const borderRadius = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [20, 0, 0, 20]);

	const handlePlay = () => {
		setIsPlaying(true);
	};

	const handleClose = (e: React.MouseEvent) => {
		e.stopPropagation();
		setIsPlaying(false);
	};

	// Video ID
	const videoId = "EdbWL9yeP9Y";

	return (
		<div ref={containerRef} className="relative h-[300vh]">
			<div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-background">
				<motion.div
					style={{ 
						scale, 
						borderRadius,
						width: "100%",
						height: "100%",
						maxHeight: "100vh",
					}}
					className={`relative overflow-hidden w-full h-full shadow-2xl ${isPlaying ? "z-50" : "z-10"}`}
				>
					{/* Video Container */}
					<div className="absolute inset-0 w-full h-full bg-black">
						{isPlaying ? (
							// ACTIVE PLAYER: Unmuted, Controls, Interactive
							<div className="w-full h-full relative animate-in fade-in duration-700">
								<iframe
									className="w-full h-full"
									src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=0&controls=1&loop=1&playlist=${videoId}&showinfo=0&rel=0&modestbranding=1`}
									allow="autoplay; encrypted-media; gyroscope; picture-in-picture"
									allowFullScreen
									title="OSSAfrica Video"
								/>
								{/* Close Button */}
								<button
									type="button"
									onClick={handleClose}
									className="absolute top-8 right-8 z-50 p-2 bg-black/50 hover:bg-black/80 text-white rounded-full backdrop-blur-md transition-all duration-300 hover:scale-110 cursor-pointer"
									aria-label="Close Video"
								>
									<X className="w-8 h-8" />
								</button>
							</div>
						) : (
							// BACKGROUND LOOP: Muted, No Controls, Pointer Events None
							<div className="relative w-full h-full">
								<div className="absolute inset-0 overflow-hidden">
									<iframe
										className="absolute top-1/2 left-1/2 w-[300%] h-[150%] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
										src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}&showinfo=0&rel=0&iv_load_policy=3&disablekb=1&modestbranding=1`}
										allow="autoplay; encrypted-media"
										title="OSSAfrica Background Video"
										style={{ filter: "brightness(0.6)" }}
									/>
								</div>
								
								{/* Content Overlay (Title + Play Button) */}
								<div className="absolute inset-0 flex flex-col items-center justify-center z-10 text-center px-4 max-w-4xl mx-auto">
									<h2 className="font-ibm-plex-mono text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 tracking-tight drop-shadow-lg">
										What we are about
									</h2>
									
									<button
										type="button"
										onClick={handlePlay}
										className="group relative inline-flex items-center justify-center w-20 h-20 md:w-24 md:h-24 bg-white/10 hover:bg-collab-heading-color backdrop-blur-sm rounded-full border border-white/30 transition-all duration-300 hover:scale-110 cursor-pointer shadow-2xl"
										aria-label="Play Video"
									>
										<div className="absolute inset-0 rounded-full bg-collab-heading-color opacity-0 group-hover:animate-ping" />
										<Play className="w-8 h-8 md:w-10 md:h-10 text-white fill-current ml-1" />
									</button>
									
									<p className="mt-6 text-white/80 font-inter text-sm md:text-base tracking-widest uppercase opacity-0 animate-pulse" style={{ animationDelay: "1s", animationFillMode: "forwards" }}>
										Watch the film
									</p>
								</div>
							</div>
						)}
					</div>
				</motion.div>
			</div>
		</div>
	);
}
