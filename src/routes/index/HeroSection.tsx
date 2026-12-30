import logo from "@/assets/images/ossafrica-logo.png";
import Container from "@/components/primitives/Container";
import Highlight from "@/components/primitives/Highlight";
import OSSButton from "@/components/primitives/OSSButton";

export default function HeroSection() {
	return (
		<section>
			<Container className="grid items-center gap-x-6 gap-y-10 py-10 lg:min-h-[calc(100svh-5rem-4rem)] lg:grid-cols-2">
				<div className="flex flex-col items-start gap-8">
					<h1 className="type-display text-dirt-color">
						The Open Source & Security Standard{" "}
						<Highlight>for Africa</Highlight>
					</h1>
					<p className="type-lead max-w-xl text-text-primary">
						OSSAfrica is where Africa's developers and security professionals
						come to build real projects, sharpen their skills, and raise the bar
						for open source across the continent.
					</p>
					<div className="flex flex-wrap gap-3">
						<OSSButton to="/volunteer" icon={false}>
							Start Contributing
						</OSSButton>
						<OSSButton to="/projects" variant="outline" icon={false}>
							See Our Projects
						</OSSButton>
					</div>
				</div>
				<img
					src={logo}
					alt=""
					width={886}
					height={1024}
					className="mx-auto h-auto w-full max-w-lg lg:mr-0 lg:max-w-[calc(max(34rem,100svh-14.5rem)*0.865)]"
				/>
			</Container>
			<div aria-hidden="true" className="weave h-10 md:h-16" />
		</section>
	);
}
