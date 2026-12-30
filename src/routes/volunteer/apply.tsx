import { createFileRoute } from "@tanstack/react-router";
import Container from "@/components/primitives/Container";
import Highlight from "@/components/primitives/Highlight";
import JoinButtons from "@/components/shared/JoinButtons";
import ApplicationForm from "@/components/volunteer/ApplicationForm";
import { VOLUNTEER_APPLICATIONS_OPEN } from "@/lib/volunteer-config";

export const Route = createFileRoute("/volunteer/apply")({
	validateSearch: (search): { role?: string } => ({
		...(typeof search.role === "string" && { role: search.role }),
	}),
	component: ApplyPage,
});

function ApplyPage() {
	const { role } = Route.useSearch();
	// The form is always visible in development so it can be worked on.
	const open = VOLUNTEER_APPLICATIONS_OPEN || import.meta.env.DEV;
	return (
		<section className="section pt-12 md:pt-16">
			<Container>
				{open ? (
					<ApplicationForm linkedRole={role} />
				) : (
					<div className="flex max-w-2xl flex-col gap-6">
						<h1 className="type-title text-dirt-color">
							Apply to <Highlight>Volunteer</Highlight>
						</h1>
						<p className="type-lead text-text-primary">
							Applications aren't open right now. Join us on Discord or WhatsApp
							to hear when they are.
						</p>
						<JoinButtons />
					</div>
				)}
			</Container>
		</section>
	);
}
