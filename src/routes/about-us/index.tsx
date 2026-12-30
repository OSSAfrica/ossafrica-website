import { createFileRoute } from "@tanstack/react-router";
import Highlight from "@/components/primitives/Highlight";
import PageHeader from "@/components/shared/PageHeader";
import MissionVision from "./-MissionVision";
import OurTeam from "./-OurTeam";
import OurValues from "./-OurValues";
import WhoWeAre from "./-WhoWeAre";

export const Route = createFileRoute("/about-us/")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div>
			<PageHeader
				title={
					<>
						About <Highlight>Us</Highlight>
					</>
				}
			/>
			<WhoWeAre />
			<MissionVision />
			<OurValues />
			<OurTeam />
		</div>
	);
}
