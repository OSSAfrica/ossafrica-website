import { createFileRoute } from "@tanstack/react-router";
import Container from "@/components/primitives/Container";
import Highlight from "@/components/primitives/Highlight";
import OSSButton from "@/components/primitives/OSSButton";
import PageHeader from "@/components/shared/PageHeader";
import ApplicationForm from "@/components/volunteer/ApplicationForm";
import { VOLUNTEER_APPLICATIONS_OPEN } from "@/lib/volunteer-config";

export const Route = createFileRoute("/volunteer/apply")({
	validateSearch: (search): { role?: string; step?: number } => ({
		...(typeof search.role === "string" && { role: search.role }),
		...((search.step === 2 || search.step === 3) && { step: search.step }),
	}),
	component: ApplyPage,
});

function ApplyPage() {
	const { role, step = 1 } = Route.useSearch();
	// The form is always visible in development so it can be worked on.
	const open = VOLUNTEER_APPLICATIONS_OPEN || import.meta.env.DEV;
	return (
		<div>
			<PageHeader
				title={
					<>
						Apply to <Highlight>Volunteer</Highlight>
					</>
				}
			/>
			<section className="section">
				<Container>
					{open ? (
						<ApplicationForm step={step} linkedRole={role} />
					) : (
						<div className="flex flex-col gap-4 max-w-2xl">
							<p className="type-lead text-text-primary">
								Applications aren't open right now. Join our Discord to hear
								when they are.
							</p>
							<OSSButton
								href="https://discord.gg/PfqjfXxYzh"
								rel="noopener noreferrer"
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
