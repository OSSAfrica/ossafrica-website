import Container from "@/components/primitives/Container";
import OSSAfricaLogo from "@/assets/images/ossafrica-logo-main-transparent.png";
import { ArrowUpRight } from "lucide-react";

export default function Contributors() {
	return (
		<section>
			<Container>
				<div className="p-8 md:p-16 bg-primary/20 my-12 md:my-24 font-inter relative overflow-hidden">
					{/* OSS Africa logo as decorative background - right side */}
					<img
						src={OSSAfricaLogo}
						alt=""
						aria-hidden="true"
						className="absolute -right-10 -top-1/2 h-[210%] w-auto object-contain opacity-15 pointer-events-none select-none"
					/>

					{/* Content */}
					<h2 className="font-ibm-plex-mono text-4xl md:text-6xl font-medium leading-tight text-dirt-color relative z-10">
						Grow as an Open Source <br />
						<span className="bg-dirt-color text-white px-2 py-1 mt-2 inline-block">
							Contributor
						</span>
					</h2>
					<p className="text-base md:text-lg mt-4 md:mt-6 text-text-primary max-w-2xl leading-relaxed relative z-10">
						Learn, collaborate, contribute and build real-world projects with a
						supportive African open-source community
					</p>
					<a
						href="/"
						className="flex items-center gap-2 mt-10 md:mt-16 font-ibm-plex-mono font-bold bg-primary text-white w-fit py-3 px-6 hover:bg-dirt-color transition-colors relative z-10"
					>
						Join Our Network <ArrowUpRight size={20} />
					</a>
				</div>
			</Container>
		</section>
	);
}
