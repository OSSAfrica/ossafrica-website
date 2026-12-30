import {
	motion,
	useReducedMotion,
	useScroll,
	useTransform,
} from "framer-motion";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { currentPromo } from "@/data/promo";
import { cn } from "@/lib/utils";

const controlClass =
	"inline-flex min-h-11 cursor-pointer items-center gap-2 bg-dirt-color px-4 font-ibm-plex-mono text-sm font-bold text-white transition-colors duration-200 hover:bg-primary-strong";

/**
 * The OSSAfrica promo. It grows as you scroll to it, filling the screen on
 * wide ones and keeping its own shape on tall ones such as phones, and
 * shrinks as you leave. A still shows until someone presses play, and nothing
 * downloads before that. It pauses when scrolled away.
 *
 * The video is full of text, so it only covers the screen by cropping when the
 * screen is close to its own shape. On other wide screens all of it shows, and
 * the space around it takes the colour of the video's edges.
 *
 * MainLayout hides the menu while this is on screen, using the id below.
 */
export default function VideoRevealSection() {
	const sectionRef = useRef<HTMLElement>(null);
	const frameRef = useRef<HTMLDivElement>(null);
	const videoRef = useRef<HTMLVideoElement>(null);
	const [promo] = useState(() => currentPromo());
	const [playing, setPlaying] = useState(false);
	const [muted, setMuted] = useState(false);
	const reducedMotion = useReducedMotion();

	const { scrollYProgress } = useScroll({
		target: sectionRef,
		offset: ["start end", "end start"],
	});
	// On wide screens the section is pinned from 1/3 to 2/3.
	const scale = useTransform(
		scrollYProgress,
		[0.05, 0.33, 0.55, 0.75],
		[0.6, 1, 1, 0.75],
	);

	useEffect(() => {
		const video = videoRef.current;
		if (!video) return;
		const observer = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) video.pause();
		});
		observer.observe(video);
		return () => observer.disconnect();
	}, []);

	// Match the space around the video to its top and bottom edges as it plays.
	useEffect(() => {
		const video = videoRef.current;
		const context = document
			.createElement("canvas")
			.getContext("2d", { willReadFrequently: true });
		if (!playing || !video || !context) return;
		context.imageSmoothingEnabled = false;
		let frame = 0;
		const paint = () => {
			if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
				for (const [name, y] of [
					["--video-top", 4],
					["--video-bottom", video.videoHeight - 5],
				] as const) {
					// Nine spots along the edge. The middle one by brightness is the
					// background, even with confetti passing over some of them.
					context.drawImage(video, 0, y, video.videoWidth, 1, 0, 0, 9, 1);
					const { data } = context.getImageData(0, 0, 9, 1);
					const [red, green, blue] = Array.from({ length: 9 }, (_, spot) =>
						Array.from(data.slice(spot * 4, spot * 4 + 3)),
					).sort((a, b) => a[0] + a[1] + a[2] - (b[0] + b[1] + b[2]))[4];
					frameRef.current?.style.setProperty(
						name,
						`rgb(${red} ${green} ${blue})`,
					);
				}
			}
			frame = requestAnimationFrame(paint);
		};
		paint();
		return () => cancelAnimationFrame(frame);
	}, [playing]);

	function togglePlay() {
		const video = videoRef.current;
		if (!video) return;
		if (video.paused) video.play().catch(() => {});
		else video.pause();
	}

	/** Back to the still, ready to play again. */
	function reset() {
		videoRef.current?.load();
		frameRef.current?.style.removeProperty("--video-top");
		frameRef.current?.style.removeProperty("--video-bottom");
		setPlaying(false);
	}

	return (
		<section
			id="video-reveal-section"
			ref={sectionRef}
			aria-label="About OSSAfrica"
			className={cn(
				"relative",
				reducedMotion ? "landscape:h-svh" : "landscape:h-[200svh]",
			)}
		>
			<div className="overflow-hidden bg-background portrait:pb-20 landscape:sticky landscape:top-0 landscape:h-svh">
				<motion.div
					ref={frameRef}
					style={{ scale: reducedMotion ? 1 : scale }}
					className="relative w-full portrait:aspect-video landscape:h-full bg-[linear-gradient(var(--video-top,#fbf4da)_50%,var(--video-bottom,#fbf4da)_50%)]"
				>
					{/* Woven edges, just outside the frame: they leave the screen as it fills. */}
					<div
						aria-hidden="true"
						className="woven-band absolute inset-y-0 right-full w-6 md:w-10"
					/>
					<div
						aria-hidden="true"
						className="woven-band absolute inset-y-0 left-full w-6 md:w-10"
					/>
					<video
						ref={videoRef}
						src={promo.src}
						poster={promo.poster}
						width={1920}
						height={1080}
						muted={muted}
						playsInline
						preload="none"
						aria-label={promo.label}
						onPlay={() => setPlaying(true)}
						onPause={() => setPlaying(false)}
						onEnded={reset}
						onClick={togglePlay}
						className="size-full cursor-pointer object-contain [@media(min-aspect-ratio:5/3)_and_(max-aspect-ratio:2/1)]:object-cover"
					/>
					{playing ? (
						<div className="absolute right-6 flex gap-2 portrait:top-full portrait:mt-3 landscape:bottom-6">
							<button
								type="button"
								onClick={togglePlay}
								className={controlClass}
							>
								<Pause size={16} />
								Pause
							</button>
							<button
								type="button"
								onClick={() => setMuted(!muted)}
								className={controlClass}
							>
								{muted ? <Volume2 size={16} /> : <VolumeX size={16} />}
								{muted ? "Unmute" : "Mute"}
							</button>
						</div>
					) : (
						<button
							type="button"
							onClick={togglePlay}
							aria-label="Play video"
							className="absolute top-1/2 left-1/2 grid size-14 -translate-1/2 cursor-pointer place-content-center rounded-full bg-dirt-color text-white shadow-lg transition-[background-color,scale] duration-200 hover:scale-105 hover:bg-primary-strong md:size-24"
						>
							<Play className="ml-0.5 size-6 fill-current md:ml-1 md:size-9" />
						</button>
					)}
				</motion.div>
			</div>
		</section>
	);
}
