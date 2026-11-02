import PageState from "./PageState";

export default function ErrorPage({ reset }: { reset?: () => void }) {
	return (
		<PageState
			eyebrow="Something went wrong"
			title="We couldn’t load this page"
			description="Please try again. If the problem continues, return home and try a different page."
			retry={reset ?? (() => window.location.reload())}
		/>
	);
}
