import {
	motion,
	useReducedMotion,
	useScroll,
	useTransform,
} from "framer-motion";
import { Play } from "lucide-react";
import { useEffect, useRef } from "react";
import poster from "@/assets/video/documentary-poster.jpg";
import { cn } from "@/lib/utils";

const PLAYER_ORIGIN = "https://www.youtube-nocookie.com";
const PLAYER_URL = `${PLAYER_ORIGIN}/embed/meKdNrT-fu4?autoplay=1&enablejsapi=1&playsinline=1&rel=0`;
const ENDED = 0;

interface VideoRevealSectionProps {
	/** Whether the player is showing, rather than the still. */
	open: boolean;
	onOpenChange: (open: boolean) => void;
}

/**
 * The OSSAfrica documentary, played from YouTube. It grows as you scroll to
 * it, filling the screen on wide ones and keeping its own shape on tall ones
 * such as phones, and shrinks as you leave. A still shows until someone
 * presses play, and nothing loads from YouTube before that. It pauses when
 * scrolled away, and goes back to the still when it ends.
 *
 * MainLayout hides the menu while this is on screen, using the id below.
 */
export default function VideoRevealSection({
	open,
	onOpenChange,
}: VideoRevealSectionProps) {
	const sectionRef = useRef<HTMLElement>(null);
	const playerRef = useRef<HTMLIFrameElement>(null);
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

	function send(message: object) {
		playerRef.current?.contentWindow?.postMessage(
			JSON.stringify(message),
			PLAYER_ORIGIN,
		);
	}

	useEffect(() => {
		const player = playerRef.current;
		if (!open || !player) return;

		// The link at the top of the page opens the player before it is in view.
		let seen = false;
		const observer = new IntersectionObserver(([entry]) => {
			if (entry.isIntersecting) seen = true;
			else if (seen) {
				player.contentWindow?.postMessage(
					JSON.stringify({ event: "command", func: "pauseVideo", args: [] }),
					PLAYER_ORIGIN,
				);
			}
		});
		observer.observe(player);

		function onMessage(event: MessageEvent) {
			if (
				event.origin !== PLAYER_ORIGIN ||
				event.source !== player?.contentWindow ||
				typeof event.data !== "string"
			)
				return;
			try {
				if (JSON.parse(event.data).info?.playerState === ENDED)
					onOpenChange(false);
			} catch {
				// Not a player update.
			}
		}
		window.addEventListener("message", onMessage);

		return () => {
			observer.disconnect();
			window.removeEventListener("message", onMessage);
		};
	}, [open, onOpenChange]);

	return (
		<section
			id="video-reveal-section"
			ref={sectionRef}
			aria-label="About OSSAfrica"
			className={cn(
				"relative portrait:scroll-mt-20",
				reducedMotion ? "landscape:h-svh" : "landscape:h-[200svh]",
			)}
		>
			<div className="overflow-hidden bg-background portrait:pb-20 landscape:sticky landscape:top-0 landscape:h-svh">
				<motion.div
					style={{ scale: reducedMotion ? 1 : scale }}
					className="relative w-full bg-black portrait:aspect-video landscape:h-full"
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
					{open ? (
						<iframe
							ref={playerRef}
							src={PLAYER_URL}
							title="There's Room for You in Open Source, the OSSAfrica documentary"
							allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
							allowFullScreen
							referrerPolicy="strict-origin-when-cross-origin"
							onLoad={() => {
								// Ask the player to report when the video ends.
								send({ event: "listening" });
								playerRef.current?.focus({ preventScroll: true });
							}}
							className="block size-full border-0"
						/>
					) : (
						<button
							type="button"
							onClick={() => onOpenChange(true)}
							aria-label="Play the OSSAfrica documentary: There's Room for You in Open Source"
							className="group block size-full cursor-pointer"
						>
							<img
								src={poster}
								alt=""
								width={1280}
								height={720}
								loading="lazy"
								className="size-full object-cover"
							/>
							<span className="absolute top-1/2 left-1/2 grid size-14 -translate-1/2 place-content-center rounded-full bg-dirt-color text-white shadow-lg transition-[background-color,scale] duration-200 group-hover:scale-105 group-hover:bg-primary-strong md:size-24">
								<Play className="ml-0.5 size-6 fill-current md:ml-1 md:size-9" />
							</span>
						</button>
					)}
				</motion.div>
			</div>
		</section>
	);
}
