import { ArrowUpRight } from "lucide-react";
import {
	BsTwitterX,
	BsGithub,
	BsLinkedin,
	BsYoutube,
	BsInstagram,
	BsTiktok,
	BsDiscord,
} from "react-icons/bs";
import ossAfricaLogo from "@/assets/images/ossafrica-logo-main-transparent.png";
import Container from "@/components/primitives/Container";

export default function Footer() {
	return (
		<footer className="bg-secondary text-white pt-20 pb-10">
			<Container>
				{/* Newsletter Section */}
				<div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-20 gap-8">
					<h2 className="font-ibm-plex-mono text-4xl md:text-5xl lg:text-6xl font-medium max-w-2xl leading-tight">
						Stay in the Loop <br /> with{" "}
						<span className="bg-footer-ossafrica text-secondary px-2">
							OSSAfrica
						</span>
					</h2>

					<div className="flex flex-col sm:flex-row gap-4 w-full max-w-2xl">
						<input
							type="email"
							placeholder="Enter your email"
							className="flex-1 bg-transparent border border-white/30 p-4 text-white placeholder:text-white/40 focus:outline-none focus:border-white transition-colors rounded-sm font-ibm-plex-mono"
						/>
						<button
							type="button"
							className="bg-primary hover:bg-primary/90 text-white px-8 py-4 font-ibm-plex-mono font-medium flex items-center justify-center gap-2 transition-colors rounded-sm shadow-lg whitespace-nowrap cursor-pointer"
						>
							Subscribe
							<ArrowUpRight className="w-5 h-5" />
						</button>
					</div>
				</div>

				<div className="border-t border-white/20 mb-16" />

				{/* Main Content Flexbox Layout */}
				<div className="flex flex-col lg:flex-row gap-12 lg:gap-20 mb-20 justify-between">
					{/* Brand Column */}
					<div className="flex flex-col gap-6 max-w-md">
						<div className="bg-footer-ossafrica w-fit p-4 rounded-sm">
							<img
								src={ossAfricaLogo}
								alt="OSSAfrica Logo"
								className="h-30 w-auto object-contain"
							/>
						</div>
						<p className="font-inter text-white/80 leading-relaxed">
							Building a Secure and Open Future for Africa.
						</p>
						<button
							type="button"
							className="bg-primary hover:bg-primary/90 text-white px-8 py-4 font-ibm-plex-mono font-medium flex items-center gap-2 transition-colors rounded-sm shadow-lg w-fit mt-4 cursor-pointer"
						>
							Join Our Network
							<ArrowUpRight className="w-5 h-5" />
						</button>
					</div>

					{/* Links Columns Wrapper */}
					<div className="flex flex-wrap gap-12 lg:gap-24">
						<div className="space-y-6">
							<h3 className="font-ibm-plex-mono text-xl font-medium text-white/90">
								Community
							</h3>
							<ul className="space-y-4 font-inter text-white/60">
								<li>
									<a href="/" className="hover:text-white transition-colors">
										GitHub Organization
									</a>
								</li>
								<li>
									<a href="/" className="hover:text-white transition-colors">
										Discord Server
									</a>
								</li>
								<li>
									<a href="/" className="hover:text-white transition-colors">
										Events & Meetups
									</a>
								</li>
							</ul>
						</div>

						<div className="space-y-6">
							<h3 className="font-ibm-plex-mono text-xl font-medium text-white/90">
								Resources
							</h3>
							<ul className="space-y-4 font-inter text-white/60">
								<li>
									<a href="/" className="hover:text-white transition-colors">
										Security Guidelines
									</a>
								</li>
								<li>
									<a href="/" className="hover:text-white transition-colors">
										Open Source Wiki
									</a>
								</li>
								<li>
									<a href="/" className="hover:text-white transition-colors">
										Partner Program
									</a>
								</li>
							</ul>
						</div>

						<div className="space-y-6">
							<h3 className="font-ibm-plex-mono text-xl font-medium text-white/90">
								Legal
							</h3>
							<ul className="space-y-4 font-inter text-white/60">
								<li>
									<a href="/" className="hover:text-white transition-colors">
										Code of Conduct
									</a>
								</li>
								<li>
									<a href="/" className="hover:text-white transition-colors">
										Privacy Policy
									</a>
								</li>
							</ul>
						</div>
					</div>
				</div>

				{/* Bottom Bar */}
				<div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
					<p className="font-inter text-sm text-white/40">
						© 2025 - Present | OSSAfrica. All rights reserved.
					</p>
					<p className="font-inter text-sm text-white/40">
						Site Developed with Caution by OSSAfrica
					</p>
					<div className="flex items-center gap-6 text-white/60">
						<a
							href="https://discord.gg/xKaFkRGvxq"
							target="_blank"
							rel="noopener noreferrer"
							className="hover:text-white transition-colors"
						>
							<BsDiscord className="w-5 h-5" />
						</a>
						<a
							href="https://x.com/ossafrica_org"
							target="_blank"
							rel="noopener noreferrer"
							className="hover:text-white transition-colors"
						>
							<BsTwitterX className="w-5 h-5" />
						</a>
						<a
							href="https://github.com/OSSAfrica"
							target="_blank"
							rel="noopener noreferrer"
							className="hover:text-white transition-colors"
						>
							<BsGithub className="w-5 h-5" />
						</a>
						<a
							href="https://linkedin.com/company/OSSAfrica"
							target="_blank"
							rel="noopener noreferrer"
							className="hover:text-white transition-colors"
						>
							<BsLinkedin className="w-5 h-5" />
						</a>
						<a
							href="https://youtube.com/@OSSAfrica"
							target="_blank"
							rel="noopener noreferrer"
							className="hover:text-white transition-colors"
						>
							<BsYoutube className="w-5 h-5" />
						</a>
						<a
							href="https://instagram.com/ossafrica"
							target="_blank"
							rel="noopener noreferrer"
							className="hover:text-white transition-colors"
						>
							<BsInstagram className="w-5 h-5" />
						</a>
						<a
							href="https://tiktok.com/@ossafrica"
							target="_blank"
							rel="noopener noreferrer"
							className="hover:text-white transition-colors"
						>
							<BsTiktok className="w-5 h-5" />
						</a>
					</div>
				</div>
			</Container>
		</footer>
	);
}
