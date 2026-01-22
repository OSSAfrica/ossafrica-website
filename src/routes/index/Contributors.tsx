import Container from "@/components/primitives/Container";
import { ArrowUpRight } from "lucide-react";

export default function Contributors() {
	return (
		<section>
			<Container>
				<div className="p-8 md:p-16 bg-primary/20 my-12 md:my-24 font-inter">
					<h2 className="font-ibm-plex-mono text-4xl md:text-6xl font-medium leading-tight text-dirt-color">
						Grow as an Open Source <br />
						<span className="bg-dirt-color text-white px-2 py-1 mt-2 inline-block">
							Contributor
						</span>
					</h2>
					<p className="text-base md:text-lg mt-4 md:mt-6 text-text-primary max-w-2xl leading-relaxed">
						Learn, collaborate, contribute and build real-world projects with a
						supportive African open-source community
					</p>
					<a
						href="/"
						className="flex items-center gap-2 mt-10 md:mt-16 font-ibm-plex-mono font-bold bg-primary text-white w-fit py-3 px-6 hover:bg-dirt-color transition-colors"
					>
						Join Our Network <ArrowUpRight size={20} />
					</a>
				</div>
			</Container>
		</section>
	);
}
