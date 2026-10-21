export default function ProjectsRefreshNotice({
	retry,
	refreshing,
}: {
	retry: () => void;
	refreshing: boolean;
}) {
	return (
		<div role="status" className="font-inter text-sm text-text-primary my-6">
			Showing saved project details. The latest update is temporarily
			unavailable.{" "}
			<button
				type="button"
				onClick={retry}
				disabled={refreshing}
				className="text-primary underline underline-offset-4 disabled:opacity-60"
			>
				{refreshing ? "Updating…" : "Try again"}
			</button>
		</div>
	);
}
