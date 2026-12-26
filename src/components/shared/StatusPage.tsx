import { ArrowLeft, Home } from "lucide-react";
import OSSAfricaLogo from "@/assets/images/ossafrica-logo-main-transparent.png";
import Highlight from "@/components/primitives/Highlight";
import OSSButton from "@/components/primitives/OSSButton";

/** The full-page message behind the 404 and error pages. */
export default function StatusPage({
	code,
	title,
	highlight,
	message,
}: {
	code: string;
	title: string;
	/** The end of the title, shown in the brown box. */
	highlight: string;
	message: string;
}) {
	return (
		<div className="min-h-screen bg-background relative overflow-hidden flex items-center justify-center px-(--gutter) py-16">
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
						<h1 className="type-display font-bold bg-linear-to-r from-(--primary-600) via-secondary to-(--primary-600) bg-clip-text text-transparent animate-in fade-in slide-in-from-bottom-4 duration-500">
							{code}
						</h1>
						{/* Decorative underline */}
						<div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-32 h-1 bg-linear-to-r from-transparent via-primary to-transparent" />
					</div>

					<h2 className="type-heading text-dirt-color mt-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
						{title} <Highlight>{highlight}</Highlight>
					</h2>

					<p className="type-lead text-text-primary max-w-lg mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
						{message}
					</p>
				</div>

				{/* Action Buttons with African flair */}
				<div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
					<OSSButton to="/" icon={false} className="w-full sm:w-48">
						<Home className="w-5 h-5" />
						Return Home
					</OSSButton>
					<OSSButton
						icon={false}
						onClick={() => window.history.back()}
						variant="outline"
						className="w-full sm:w-48"
					>
						<ArrowLeft className="w-5 h-5" />
						Go Back
					</OSSButton>
				</div>
			</div>
		</div>
	);
}
