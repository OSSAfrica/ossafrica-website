import logo from "@/assets/images/ossafrica-logo.png";
import Container from "@/components/primitives/Container";
import Highlight from "@/components/primitives/Highlight";
import OSSButton from "@/components/primitives/OSSButton";
import FilmCard from "@/routes/index/-FilmCard";

interface HeroSectionProps {
	/** Goes to the documentary further down the page and plays it. */
	onWatchFilm: () => void;
}

export default function HeroSection({ onWatchFilm }: HeroSectionProps) {
	return (
		<section>
			<Container className="relative grid items-center gap-x-6 py-12 lg:min-h-[calc(100svh-5rem-4rem)] lg:grid-cols-2 lg:py-10 short:py-6">
				<div className="relative z-10 flex flex-col items-start gap-8 short:gap-5">
					<FilmCard onWatch={onWatchFilm} />
					<h1 className="type-display text-dirt-color">
						The Open Source & Security Standard{" "}
						<Highlight>for Africa</Highlight>
					</h1>
					<p className="type-lead max-w-xl text-text-primary">
						OSSAfrica is where Africa's developers and security professionals
						come to build real projects, sharpen their skills, and raise the bar
						for open source across the continent.
					</p>
					<div className="grid w-full gap-3 sm:flex">
						<OSSButton to="/volunteer" icon={false} className="w-full sm:w-fit">
							Start Contributing
						</OSSButton>
						<OSSButton
							to="/projects"
							variant="outline"
							icon={false}
							className="w-full sm:w-fit"
						>
							See Our Projects
						</OSSButton>
					</div>
				</div>
				{/* On small screens it fills the space behind the text, faded. */}
				<img
					src={logo}
					alt=""
					width={886}
					height={1024}
					className="absolute inset-0 size-full object-contain p-4 opacity-15 md:object-right lg:static lg:ml-auto lg:h-auto lg:max-w-[calc(max(34rem,100svh-14.5rem)*0.865)] lg:p-0 lg:opacity-100"
				/>
			</Container>
			<div aria-hidden="true" className="weave h-10 md:h-16" />
		</section>
	);
}
