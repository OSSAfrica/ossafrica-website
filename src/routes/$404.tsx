import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Home } from "lucide-react";
import OSSAfricaLogo from "@/assets/images/ossafrica-logo-main-transparent.png";

export const Route = createFileRoute("/$404")({
	component: NotFound,
});

export default function NotFound() {
	return (
		<div className="min-h-screen bg-background relative overflow-hidden flex items-center justify-center px-4 py-20">
			{/* African-inspired Geometric Background Patterns */}
			<div className="absolute inset-0 opacity-5 pointer-events-none">
				{/* Diagonal stripes pattern */}
				<div
					className="absolute inset-0"
					style={{
						backgroundImage: `repeating-linear-gradient(
							45deg,
							transparent,
							transparent 35px,
							var(--primary-500) 35px,
							var(--primary-500) 70px
						)`,
					}}
				/>
			</div>

			{/* Warm gradient orbs - African sunset colors */}
			<div className="absolute top-20 left-10 w-72 h-72 bg-primary-500 rounded-full mix-blend-multiply filter blur-[100px] opacity-20 animate-pulse" />
			<div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary-500 rounded-full mix-blend-multiply filter blur-[120px] opacity-15 animate-pulse delay-700" />
			<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-warning-500 rounded-full mix-blend-multiply filter blur-[100px] opacity-10 animate-pulse delay-1000" />

			<div className="max-w-3xl w-full text-center relative z-10">
				{/* Decorative Top Border - African Pattern */}
				<div className="flex justify-center gap-2 mb-12">
					<div className="w-3 h-3 bg-primary rotate-45" />
					<div className="w-3 h-3 bg-secondary rotate-45" />
					<div className="w-3 h-3 bg-primary rotate-45" />
					<div className="w-3 h-3 bg-secondary rotate-45" />
					<div className="w-3 h-3 bg-primary rotate-45" />
				</div>

				{/* Logo with African-inspired frame */}
				<div className="flex justify-center mb-12 relative">
					<div className="absolute inset-0 bg-linear-to-br from-primary/20 via-transparent to-secondary/20 rounded-full blur-2xl" />
					<div className="relative">
						<img
							src={OSSAfricaLogo}
							alt="OSSAfrica Logo"
							className="w-40 h-40 md:w-48 md:h-48 object-contain drop-shadow-2xl animate-in zoom-in duration-700"
						/>
					</div>
				</div>

				{/* 404 Text with African warmth */}
				<div className="space-y-6">
					<div className="relative inline-block">
						<h1 className="font-ibm-plex-mono text-8xl md:text-9xl font-bold bg-linear-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-in fade-in slide-in-from-bottom-4 duration-500">
							404
						</h1>
						{/* Decorative underline */}
						<div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-32 h-1 bg-linear-to-r from-transparent via-primary to-transparent" />
					</div>

					<h2 className="font-ibm-plex-mono text-2xl md:text-4xl font-semibold text-foreground mt-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
						Lost in the Savanna
					</h2>

					<p className="font-inter text-base md:text-lg text-muted-foreground max-w-lg mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
						This path doesn't exist in our digital landscape. Let's guide you
						back to familiar territory.
					</p>
				</div>

				{/* Action Buttons with African flair */}
				<div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
					<Link
						to="/"
						className="group inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 font-ibm-plex-mono text-sm font-medium hover:bg-primary/90 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/30 relative overflow-hidden"
					>
						<div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
						<Home className="w-5 h-5" />
						Return Home
					</Link>
					<button
						type="button"
						onClick={() => window.history.back()}
						className="group inline-flex items-center gap-3 bg-transparent text-primary px-8 py-4 font-ibm-plex-mono text-sm font-medium border-2 border-primary/40 hover:bg-primary/10 hover:border-primary transition-all duration-300 hover:scale-105 relative overflow-hidden"
					>
						<div className="absolute inset-0 bg-linear-to-r from-transparent via-primary/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
						<ArrowLeft className="w-5 h-5" />
						Go Back
					</button>
				</div>

				{/* Decorative Bottom Pattern - African Motif */}
				<div className="pt-16 flex justify-center gap-3 animate-in fade-in duration-700 delay-700">
					<div className="flex gap-1">
						<div className="w-2 h-8 bg-primary" />
						<div className="w-2 h-8 bg-primary/60" />
						<div className="w-2 h-8 bg-primary/30" />
					</div>
					<div className="w-8 h-8 border-2 border-primary rotate-45" />
					<div className="flex gap-1">
						<div className="w-2 h-8 bg-primary/30" />
						<div className="w-2 h-8 bg-primary/60" />
						<div className="w-2 h-8 bg-primary" />
					</div>
				</div>
			</div>
		</div>
	);
}
