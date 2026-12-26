export default function ProjectsRefreshNotice({
	retry,
	refreshing,
}: {
	retry: () => void;
	refreshing: boolean;
}) {
	return (
		<div role="status" className="type-small text-text-primary mb-6">
			Showing saved project details. The latest update is temporarily
			unavailable.{" "}
			<button
				type="button"
				onClick={retry}
				disabled={refreshing}
				className="text-primary-strong underline underline-offset-4 disabled:opacity-60"
			>
				{refreshing ? "Updating…" : "Try again"}
			</button>
		</div>
	);
}
