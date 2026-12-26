import OSSButton from "@/components/primitives/OSSButton";

export default function HeroSection() {
	return (
		<section className="flex flex-col justify-center gap-8 py-12 lg:min-h-[calc(100vh-5rem)]">
			<div className="relative">
				<div className="pointer-events-none absolute -inset-x-20 top-1/2 -z-10 h-full -translate-y-1/2 rounded-full bg-primary opacity-20 blur-[100px]" />
				<h1 className="type-display max-w-280 text-balance">
					The Open Source & Security{" "}
					<span className="bg-linear-to-b from-(--primary-600) to-(--primary-900) bg-clip-text font-medium text-transparent">
						Standard for Africa
					</span>
				</h1>
			</div>
			<p className="type-lead max-w-2xl text-text-primary">
				OSSAfrica is where Africa's developers and security professionals come
				to build real projects, sharpen their skills, and raise the bar for open
				source across the continent.
			</p>
			<OSSButton to="/volunteer" icon={false}>
				Start Contributing
			</OSSButton>
		</section>
	);
}
