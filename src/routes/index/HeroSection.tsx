import { Shield } from "lucide-react";
import OSSButton from "@/components/primitives/OSSButton";

export default function HeroSection() {
	return (
		<section
			className={`font-ibm-plex-mono flex flex-col gap-10 justify-center lg:min-h-screen leading-normal`}
		>
			<div className="relative group">
				{/* Hero Glow Effect - More Pronounced */}
				<div className="absolute -inset-x-20 top-1/2 -translate-y-1/2 h-full bg-[#d78941] opacity-20 blur-[100px] rounded-full -z-10 pointer-events-none" />
				<h1 className="sm:text-6xl sm:mt-20 md:text-7xl text-5xl md:max-w-4xl max-w-xl lg:mt-[-30px] lg:text-[6rem] lg:max-w-280">
					Africa's{" "}
					<span className="font-medium bg-linear-to-b from-[#d78941] via-[#b56d2b] to-[#78350f] bg-clip-text text-transparent">
						Open Source & Security{" "}
					</span>
					Community
				</h1>
			</div>
			<p className="text-base md:text-lg lg:text-xl sm:max-w-xl md:max-w-xl text-muted-foreground lg:max-w-2xl leading-normal font-inter">
				OSSAfrica connects developers, security professionals, and open-source
				enthusiasts across Africa to collaborate, build, and strengthen a more
				secure open-source ecosystem.
			</p>
			<div className="flex gap-4 w-fit flex-col sm:flex-row">
				<OSSButton
					href="/"
					icon={false}
					className="bg-primary text-primary-foreground px-4 py-3 md:py-4 text-sm md:text-base hover:bg-dirt-color"
				>
					Start Contributing
				</OSSButton>
				<OSSButton
					href="/"
					icon={false}
					className="px-4 py-3 md:py-4 text-sm md:text-base bg-white outline-muted outline-1 hover:bg-primary hover:text-white"
				>
					<Shield size={20} className="mr-3" />
					Explore Security
				</OSSButton>
			</div>
		</section>
	);
}
