import { createFileRoute } from "@tanstack/react-router";
import Container from "@/components/primitives/Container";
import OSSButton from "@/components/primitives/OSSButton";
import PageHeader from "@/components/shared/PageHeader";
import ApplicationForm from "@/components/volunteer/ApplicationForm";
import { VOLUNTEER_APPLICATIONS_OPEN } from "@/data/volunteer";

export const Route = createFileRoute("/volunteer/apply")({
	component: ApplyPage,
});

function ApplyPage() {
	// The form is always visible in development so it can be worked on.
	const open = VOLUNTEER_APPLICATIONS_OPEN || import.meta.env.DEV;
	return (
		<div>
			<PageHeader
				className="md:px-6 lg:px-12"
				title={
					<>
						<span className="text-dirt-color">Apply to </span>
						<span className="bg-dirt-color text-white px-3 py-1 inline-block mt-2">
							Volunteer
						</span>
					</>
				}
			/>
			<section className="py-12 md:py-20 md:px-6 lg:px-12">
				<Container>
					{open ? (
						<ApplicationForm />
					) : (
						<div className="flex flex-col gap-4 max-w-2xl">
							<p className="font-inter text-lg text-text-primary">
								Applications aren't open right now. Join our Discord to hear
								when they are.
							</p>
							<OSSButton
								href="https://discord.gg/PfqjfXxYzh"
								rel="noopener noreferrer"
								className="bg-dirt-color text-white px-6 py-3 hover:bg-dirt-color/90 text-sm w-fit"
							>
								Join Discord
							</OSSButton>
						</div>
					)}
				</Container>
			</section>
		</div>
	);
}
