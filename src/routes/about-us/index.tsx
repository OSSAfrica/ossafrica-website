import { createFileRoute } from "@tanstack/react-router";
import Contributors from "../index/Contributors";

export const Route = createFileRoute("/about-us/")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div>
			<Contributors />
		</div>
	);
}
