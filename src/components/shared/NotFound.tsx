import StatusPage from "@/components/shared/StatusPage";

export default function NotFound() {
	return (
		<StatusPage
			code="404"
			title="Lost in the"
			highlight="Savanna"
			message="This path doesn't exist in our digital landscape. Let's guide you back to familiar territory."
		/>
	);
}
