export function hasEventEnded(
	event: { status: string; ends_at: string },
	now = Date.now(),
): boolean {
	return event.status === "Past" || Date.parse(event.ends_at) <= now;
}
