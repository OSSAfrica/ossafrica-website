import Container from "@/components/primitives/Container";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight} from "lucide-react";
import { FaCalendarDays } from "react-icons/fa6";
import { FaCodePullRequest } from "react-icons/fa6";
import { IoShieldSharp } from "react-icons/io5";
import { BsPeopleFill } from "react-icons/bs";


export default function CommunityArchitecture() {

	return (
		<section className="bg-secondary py-24 text-white overflow-hidden">
			<Container>
				{/* Header Section */}
				<div className="flex flex-col gap-6 mb-16 max-w-3xl">
					<h2 className="font-ibm-plex-mono text-5xl md:text-6xl font-medium leading-tight">
						Architecture of Our <br />
						<span className="bg-footer-ossafrica text-dirt-color px-3 py-1 inline-block mt-2">
							Community
						</span>
					</h2>
					<p className="font-inter text-lg opacity-80 leading-relaxed">
						We are building a decentralised hub where security researchers,
						developers, and open source enthusiasts converge to solve local
						problems with global standards.
					</p>
				</div>

				{/* Flex Grid Container */}
				<div className="flex flex-col gap-6">
					{/* Row 1 */}
					<div className="flex flex-col lg:flex-row gap-6 w-full">
						{/* Card 1 */}
						<div className="bg-white p-8 flex-1 xl:flex-2 flex flex-col relative overflow-hidden group">
							<FaCodePullRequest className="size-48 text-primary/10 absolute -top-5 -right-5 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6" />
							<div className="px-4 py-2 border-primary border inline-block mb-6 bg-primary/10 w-fit relative z-10">
								<FaCodePullRequest className="text-primary size-10" />
							</div>
							<h3 className="text-dirt-color font-ibm-plex-mono font-semibold text-xl mb-2 relative z-10">Open Source Advocacy</h3>
							<p className="text-text-primary font-inter mb-6 relative z-10">
								Promoting transparency and collaboration. We support projects that solve critical infrastructure challenges across the continent using open technologies.
							</p>
							<Link to="/" className="text-primary font-bold font-ibm-plex-mono border-primary border px-8 py-4 mt-auto flex items-center gap-2 w-fit relative z-10 hover:bg-primary hover:text-white transition-colors">
								Read More
								<ArrowUpRight size={20} />
							</Link>
						</div>

						{/* Card 2 */}
						<div className="bg-white p-8 flex-1 flex flex-col relative overflow-hidden group">
							<IoShieldSharp className="size-48 text-primary/10 absolute -top-5 -right-5 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6" />
							<div className="px-4 py-2 border-primary border inline-block mb-6 bg-primary/10 w-fit relative z-10">
								<IoShieldSharp className="text-primary size-10" />
							</div>
							<h3 className="text-dirt-color font-ibm-plex-mono font-semibold text-xl mb-2 relative z-10">Security First</h3>
							<p className="text-text-primary font-inter mb-6 relative z-10">
								Educating the next generation of InfoSec professionals. From penetration testing to secure coding practices.
							</p>
						</div>
					</div>

					{/* Row 2 */}
					<div className="flex flex-col lg:flex-row gap-6 w-full">
						{/* Card 3 */}
						<div className="bg-white p-8 flex-1 xl:flex-2 flex flex-col relative overflow-hidden group">
							<BsPeopleFill className="size-48 text-primary/10 absolute -top-5 -right-5 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6" />
							<div className="px-4 py-2 border-primary border inline-block mb-6 bg-primary/10 w-fit relative z-10">
								<BsPeopleFill className="text-primary size-10" />
							</div>
							<h3 className="text-dirt-color font-ibm-plex-mono font-semibold text-xl mb-2 relative z-10">Community Hub</h3>
							<p className="text-text-primary font-inter mb-6 relative z-10">
								A network of networks. Connecting disjointed tech communities into a cohesive force.
							</p>
							<Link to="/" className="text-primary font-bold font-ibm-plex-mono border-primary border px-8 py-4 mt-auto flex items-center gap-2 w-fit relative z-10 hover:bg-primary hover:text-white transition-colors">
								Read More
								<ArrowUpRight size={20} />
							</Link>
						</div>

						{/* Card 4 */}
						<div className="bg-white p-8 flex-1 xl:flex-3 flex flex-col relative overflow-hidden group">
							<FaCalendarDays className="size-48 text-primary/10 absolute -top-5 -right-5 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6" />
							<div className="px-4 py-2 border-primary border inline-block mb-6 bg-primary/10 w-fit relative z-10">
								<FaCalendarDays className="text-primary size-10" />
							</div>
							<h3 className="text-dirt-color font-ibm-plex-mono font-semibold text-xl mb-2 relative z-10">Knowledge Exchange</h3>
							<p className="text-text-primary font-inter mb-6 relative z-10">
								Workshops, hackathons, and mentorship programs designed to elevate the skill level of African developers.
							</p>
							<Link to="/" className="text-primary font-bold font-ibm-plex-mono border-primary border px-8 py-4 mt-auto flex items-center gap-2 w-fit relative z-10 hover:bg-primary hover:text-white transition-colors">
								See Our Events
								<ArrowUpRight size={20} />
							</Link>
						</div>
					</div>
				</div>
			</Container>
		</section>
	);
}

