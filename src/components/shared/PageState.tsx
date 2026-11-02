import { ArrowLeft, Home, RefreshCw } from "lucide-react";
import type { ReactNode } from "react";

const actionClass =
	"inline-flex min-h-11 items-center justify-center gap-2 px-6 py-3 font-ibm-plex-mono text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

export default function PageState({
	eyebrow,
	title,
	description,
	retry,
	browseProjects = false,
}: {
	eyebrow: string;
	title: string;
	description: ReactNode;
	retry?: () => void;
	browseProjects?: boolean;
}) {
	return (
		<section
			className="flex min-h-[65vh] items-center justify-center bg-background px-6 py-20 text-center"
			aria-label={eyebrow}
		>
			<div className="mx-auto w-full max-w-2xl border border-border bg-white px-6 py-12 sm:px-12 sm:py-16">
				<p className="mb-6 font-ibm-plex-mono text-sm font-semibold uppercase tracking-widest text-primary">
					{eyebrow}
				</p>
				<h1 className="text-balance font-ibm-plex-mono text-3xl font-bold text-dirt-color sm:text-4xl">
					{title}
				</h1>
				<p className="mx-auto mt-5 max-w-lg text-pretty font-inter text-base leading-relaxed text-text-primary">
					{description}
				</p>
				<div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
					{retry && (
						<button
							type="button"
							onClick={retry}
							className={`${actionClass} bg-primary text-white hover:bg-primary/90`}
						>
							<RefreshCw size={16} aria-hidden="true" />
							Try again
						</button>
					)}
					{browseProjects && (
						<a
							href="/projects"
							className={`${actionClass} bg-primary text-white hover:bg-primary/90`}
						>
							<ArrowLeft size={16} aria-hidden="true" />
							Browse projects
						</a>
					)}
					<a
						href="/"
						className={`${actionClass} border border-border text-dirt-color hover:bg-background`}
					>
						<Home size={16} aria-hidden="true" />
						Return home
					</a>
				</div>
			</div>
		</section>
	);
}
