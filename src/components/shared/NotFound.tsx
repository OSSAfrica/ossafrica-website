import PageState from "./PageState";

export default function NotFound() {
	return (
		<PageState
			eyebrow="404 · Page not found"
			title="This path doesn’t lead anywhere"
			description="The link may be incorrect, or this page may have moved. You can explore our projects or start again from home."
			browseProjects
		/>
	);
}
