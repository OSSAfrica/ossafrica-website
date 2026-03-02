import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import transparentLogo from "@/assets/images/logo-transparent.png";

const NavLinks = [
	{ name: "About Us", href: "/about-us" },
	{ name: "Projects", href: "/projects" },
	{ name: "Community", href: "/community" },
	{ name: "Resources", href: "/resources" },
	{ name: "Events", href: "/events" },
];

function JoinOurNetwork({ onClick }: { onClick?: () => void }) {
	return (
		<a
			href="/"
			onClick={onClick}
			className="bg-primary/10 text-primary px-4 py-2 outline outline-primary inline-flex items-center gap-2 hover:bg-primary/20 transition-colors"
		>
			Join Our Network <ArrowUpRight size={14} />
		</a>
	);
}

function NavList() {
	const { location } = useRouterState();
	return (
		<ul className="flex gap-8">
			{NavLinks.map((item) => {
				const isActive = location.pathname === item.href;
				return (
					<li key={item.name}>
						<Link
							to={item.href}
							className={`relative text-sm font-medium pb-1 transition-colors duration-200 hover:text-primary ${
								isActive
									? "text-primary after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-primary after:content-[''] after:rounded-full"
									: "text-nav-text"
							}`}
						>
							{item.name}
						</Link>
					</li>
				);
			})}
		</ul>
	);
}

function MobileMenu({
	open,
	onClose,
}: {
	open: boolean;
	onClose: () => void;
}) {
	const { location } = useRouterState();
	const menuRef = useRef<HTMLDivElement>(null);

	// Lock scroll
	useEffect(() => {
		document.body.style.overflow = open ? "hidden" : "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [open]);

	// Close on outside click
	useEffect(() => {
		if (!open) return;
		const handler = (e: MouseEvent) => {
			if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
				onClose();
			}
		};
		document.addEventListener("mousedown", handler);
		return () => document.removeEventListener("mousedown", handler);
	}, [open, onClose]);

	return (
		<>
			{/* Backdrop */}
			<div
				aria-hidden="true"
				onClick={onClose}
				className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
					open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
				}`}
			/>

			{/* Dropdown panel */}
			<div
				ref={menuRef}
				className={`
					absolute left-0 right-0 top-full z-50
					bg-background border-b border-border/20 shadow-2xl
					overflow-hidden transition-all duration-300 ease-in-out
					lg:hidden
					${open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0 pointer-events-none"}
				`}
			>
				<nav className="px-6 py-2">
					<ul>
						{NavLinks.map((item) => {
							const isActive = location.pathname === item.href;
							return (
								<li key={item.name} className="border-b border-border/10 last:border-0">
									<Link
										to={item.href}
										onClick={onClose}
										className={`flex items-center justify-between py-4 text-[15px] font-medium transition-colors duration-150 ${
											isActive
												? "text-primary"
												: "text-nav-text hover:text-primary"
										}`}
									>
										{item.name}
										{isActive && (
											<span className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
										)}
									</Link>
								</li>
							);
						})}
					</ul>
				</nav>

				<div className="px-6 pb-6 pt-3">
					<JoinOurNetwork onClick={onClose} />
				</div>
			</div>
		</>
	);
}

export default function Header() {
	const [open, setOpen] = useState(false);

	return (
		<header className="flex items-center justify-between bg-background text-nav-text font-ibm-plex-mono relative z-50 h-20">
			{/* Logo */}
			<Link to="/" className="shrink-0">
				<img
					src={transparentLogo}
					alt="OSSAfrica logo"
					width="100px"
				/>
			</Link>

			{/* Desktop nav */}
			<nav className="hidden lg:block">
				<NavList />
			</nav>

			{/* Desktop CTA */}
			<div className="hidden lg:block">
				<JoinOurNetwork />
			</div>

			{/* Mobile hamburger */}
			<button
				type="button"
				onClick={() => setOpen((v) => !v)}
				aria-label={open ? "Close menu" : "Open menu"}
				aria-expanded={open}
				aria-controls="mobile-menu"
				className="lg:hidden ml-auto p-2 rounded-md hover:bg-primary/10 transition-colors duration-200"
			>
				{open ? (
					<X size={26} className="text-primary" />
				) : (
					<Menu size={26} className="text-primary" />
				)}
			</button>

			{/* Mobile dropdown */}
			<MobileMenu open={open} onClose={() => setOpen(false)} />
		</header>
	);
}
