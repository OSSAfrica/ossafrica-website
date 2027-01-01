import { Play } from "lucide-react";
import still from "@/assets/video/documentary-poster.jpg";

interface FilmCardProps {
	onWatch: () => void;
}

/**
 * Points to the documentary further down the home page. The woven edge keeps
 * moving and the play button pulses, except for people who ask for less motion.
 */
export default function FilmCard({ onWatch }: FilmCardProps) {
	return (
		<button
			type="button"
			onClick={onWatch}
			className="film-card group flex w-full max-w-xl cursor-pointer items-stretch overflow-hidden bg-(--primary-100) text-left text-dirt-color shadow-sm transition-shadow duration-300 hover:shadow-lg"
		>
			<span
				aria-hidden="true"
				className="woven-band film-card-band w-4 shrink-0 sm:w-6"
			/>
			<span className="relative w-28 shrink-0 overflow-hidden sm:w-44 short:w-32">
				{/* Close in on the faces: the words on the still are too small to read here. */}
				<img
					src={still}
					alt=""
					width={1280}
					height={720}
					className="absolute inset-0 size-full origin-[36%_18%] scale-150 object-cover object-[36%_50%] transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.7]"
				/>
				<span className="absolute inset-0 grid place-items-center bg-dirt-color/25">
					<span className="relative grid size-10 place-content-center rounded-full bg-dirt-color text-white transition-colors duration-200 group-hover:bg-primary-strong sm:size-12">
						<span
							aria-hidden="true"
							className="film-card-pulse absolute inset-0 rounded-full border-2 border-white opacity-0"
						/>
						<Play
							aria-hidden="true"
							className="ml-0.5 size-4 fill-current sm:size-5"
						/>
					</span>
				</span>
			</span>
			<span className="flex min-w-0 flex-col justify-center gap-1 px-4 py-3 sm:px-5 sm:py-4 short:py-3">
				<span className="font-ibm-plex-mono text-xs sm:text-sm">
					Watch · 2 min
				</span>
				<span className="text-balance font-ibm-plex-mono text-base leading-snug font-bold sm:text-xl short:text-base">
					There's room for you in open source
				</span>
			</span>
		</button>
	);
}
