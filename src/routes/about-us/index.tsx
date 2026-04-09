import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "@/components/shared/PageHeader";
import Contributors from "../index/Contributors";
import MissionVision from "./-MissionVision";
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
						<span className="text-black py-1 mt-2 mr-5 inline-block">
							About
						</span>
						<span className="text-dirt-color">Us</span>
					</>
				}
			/>
			<WhoWeAre />
			<MissionVision />
			<OurValues />
			<Contributors />
		</div>
	);
}
