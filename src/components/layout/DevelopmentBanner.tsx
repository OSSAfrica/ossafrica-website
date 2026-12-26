import { X } from "lucide-react";
import { useEffect, useState } from "react";
import Container from "@/components/primitives/Container";

export default function DevelopmentBanner() {
	const [isVisible, setIsVisible] = useState(true);

	// Check if user has dismissed the banner before (using localStorage)
	useEffect(() => {
		const dismissed = localStorage.getItem("dev-banner-dismissed");
		if (dismissed === "true") {
			setIsVisible(false);
		}
	}, []);

	const handleDismiss = () => {
		setIsVisible(false);
		localStorage.setItem("dev-banner-dismissed", "true");
	};

	if (!isVisible) return null;

	return (
		<div className="w-full bg-primary/10 border-b border-primary/20">
			<Container className="flex items-center justify-between py-2">
				<div className="flex items-center gap-3 flex-1">
					<span className="text-base">🚧</span>
					<p className="type-small text-dirt-color flex-1">
						Site under development - Some features may not work as expected
					</p>
				</div>
				<button
					onClick={handleDismiss}
					className="ml-4 p-1.5 hover:bg-primary/10 rounded-full transition-all duration-200 shrink-0 text-dirt-color"
					aria-label="Dismiss development banner"
					type="button"
				>
					<X className="size-4" />
				</button>
			</Container>
		</div>
	);
}
