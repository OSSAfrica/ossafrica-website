import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Play, X } from "lucide-react";
import { type MouseEvent, useRef, useState } from "react";

interface VideoData {
  videoId: string;
  title?: string;
  subtitle?: string;
}

export interface VideoRevealSectionProps {
  videoData?: VideoData;
}

export type { VideoData };

export default function VideoRevealSection(
  {
    videoData,
  }: VideoRevealSectionProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  // Three phases: expand (0-0.3), stay full (0.3-0.7), shrink back (0.7-1.0)
  // Skip scroll-driven transforms for users who prefer reduced motion
  const rawScale = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    [0.85, 1, 1, 0.85],
  );
  const rawBorderRadius = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    [20, 0, 0, 20],
  );
  const scale = prefersReducedMotion ? 1 : rawScale;
  const borderRadius = prefersReducedMotion ? 0 : rawBorderRadius;

  const handlePlay = () => {
    setIsPlaying(true);
  };

  const handleClose = (e: MouseEvent) => {
    e.stopPropagation();
    setIsPlaying(false);
  };

  // Default values if no videoData is provided
  const videoId = videoData?.videoId || "EdbWL9yeP9Y";
  const title = videoData?.title || "What we are about";
  const subtitle = videoData?.subtitle || "Watch the film";

  return (
    <div
      id="video-reveal-section"
      ref={containerRef}
      className="relative h-[200vh] md:h-[300vh]"
    >
      <div
        className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-background">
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
                  src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=0&controls=1&loop=1&playlist=${videoId}&showinfo=0&rel=0&modestbranding=1&playsinline=1`}
                  allow="autoplay; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title="OSSAfrica Video"
                />
                {/* Close Button */}
                <button
                  type="button"
                  onClick={handleClose}
                  className="absolute top-4 right-4 md:top-8 md:right-8 z-50 p-2 bg-black/50 hover:bg-black/80 text-white rounded-full backdrop-blur-md transition-colors duration-300 hover:scale-110 cursor-pointer"
                  aria-label="Close Video"
                >
                  <X className="w-8 h-8"/>
                </button>
              </div>
            ) : (
              // BACKGROUND LOOP: Muted, No Controls, Pointer Events None
              <div className="relative w-full h-full">
                <div className="absolute inset-0 overflow-hidden">
                  <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    style={{
                      aspectRatio: "16/9",
                      width: "max(100vw, calc(100vh * 16 / 9))",
                      height: "max(100vh, calc(100vw * 9 / 16))",
                    }}
                  >
                    <iframe
                      className="absolute inset-0 w-full h-full pointer-events-none"
                      src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}&showinfo=0&rel=0&iv_load_policy=3&disablekb=1&modestbranding=1&playsinline=1`}
                      allow="autoplay; encrypted-media"
                      title="OSSAfrica Background Video"
                      style={{ filter: "brightness(0.6)" }}
                    />
                  </div>
                </div>

                {/* Dark overlay for text contrast */}
                <div
                  className="absolute inset-0 bg-linear-to-b from-black/40 via-black/50 to-black/40 pointer-events-none"/>

                {/* Content Overlay (Title + Play Button) */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center z-10 text-center px-4 max-w-4xl mx-auto">
                  <h2
                    className="font-ibm-plex-mono text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 tracking-tight"
                    style={{
                      textShadow:
                        "0 4px 12px rgba(0, 0, 0, 0.8), 0 2px 4px rgba(0, 0, 0, 0.9), 0 0 40px rgba(0, 0, 0, 0.5)",
                    }}
                  >
                    {title}
                  </h2>

                  <button
                    type="button"
                    onClick={handlePlay}
                    className="group relative inline-flex items-center justify-center w-20 h-20 md:w-24 md:h-24 bg-white/10 hover:bg-collab-heading-color backdrop-blur-sm rounded-full border border-white/30 transition-colors duration-300 hover:scale-110 cursor-pointer shadow-2xl"
                    aria-label="Play Video"
                  >
                    <div
                      className="absolute inset-0 rounded-full bg-collab-heading-color opacity-0 group-hover:animate-ping"/>
                    <Play className="w-8 h-8 md:w-10 md:h-10 text-white fill-current ml-1"/>
                  </button>

                  <p
                    className="mt-6 text-white/90 font-inter text-sm md:text-base tracking-widest uppercase opacity-0 animate-pulse"
                    style={{
                      animationDelay: "1s",
                      animationFillMode: "forwards",
                      textShadow:
                        "0 2px 8px rgba(0, 0, 0, 0.8), 0 1px 3px rgba(0, 0, 0, 0.9)",
                    }}
                  >
                    {subtitle}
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
