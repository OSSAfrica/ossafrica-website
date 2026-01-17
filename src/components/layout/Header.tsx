import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import transparentLogo from "@/assets/images/logo-transparent.png";

const NavLinks = [
	{ name: "About Us", href: "/about-us" },
	{ name: "Projects", href: "/projects" },
	{ name: "Community", href: "/community" },
	{ name: "Resources", href: "/resources" },
	{ name: "Events", href: "/events" },
];

function NavList() {
	return (
		<ul className="flex gap-10">
			{NavLinks.map((item) => (
				<li key={item.name}>
					<Link to={item.href}>{item.name}</Link>
				</li>
			))}
		</ul>
	);
}

function MobileNav() {
	return (
		<div className="absolute flex gap-5 flex-col bg-background z-100 w-full p-7 top-16 lg:hidden">
			<ul className="space-y-5">
				{NavLinks.map((item) => (
					<li key={item.name}>
						<Link to={item.href}>{item.name}</Link>
					</li>
				))}
			</ul>
			<JoinOurNetwork />
		</div>
	);
}

function JoinOurNetwork() {
	return (
		<a
			href="/"
			className="bg-primary/10 text-primary px-4 py-2 outline outline-primary inline-flex max-content items-center gap-2"
		>
			Join Our Network <ArrowUpRight size={14} />
		</a>
	);
}

export default function Header() {
	const [open, setOpen] = useState(false);
	return (
		<header className="flex items-center justify-between bg-background text-nav-text font-ibm-plex-mono relative z-50 h-20">
			<div>
				<img
					src={transparentLogo}
					alt="community transparent logo"
					width={"100px"}
				/>
			</div>
			<div className="hidden lg:block">
				<NavList />
			</div>

			<div className="hidden lg:block">
				<JoinOurNetwork />
			</div>

			{open && <MobileNav />}

			<button
				type="button"
				onClick={() => setOpen(!open)}
				className="lg:hidden ml-auto"
			>
				{open ? (
					<X size={30} className="text-primary" />
				) : (
					<Menu size={30} className="text-primary" />
				)}
			</button>
		</header>
	);
}
