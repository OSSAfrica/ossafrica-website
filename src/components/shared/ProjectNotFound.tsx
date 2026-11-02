import PageState from "./PageState";

export default function ProjectNotFound() {
	return (
		<PageState
			eyebrow="Project not found"
			title="We couldn’t find this project"
			description="Check the link or browse our project list. Newly added repositories may take until the next daily refresh to appear."
			browseProjects
		/>
	);
}
