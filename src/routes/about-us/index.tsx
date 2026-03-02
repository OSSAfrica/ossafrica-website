import { createFileRoute } from "@tanstack/react-router";
import Contributors from "../index/Contributors";
import PageHeader from "@/components/shared/PageHeader";
import WhoWeAre from "./-WhoWeAre";
import MissionVision from "./-MissionVision";

export const Route = createFileRoute("/about-us/")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div>
			<PageHeader
				title={
					<>
						<span className="text-black py-1 mt-2 mr-5 inline-block">
							About
						</span>
						<span className="text-dirt-color">Us</span>
					</>
				}
			/>
			<WhoWeAre />
			<MissionVision />
			<Contributors />
		</div>
	);
}
