// Saves the published events from the OSSAfrica API to src/data/events.json.
// Runs before every build. If the API can't be reached, the saved file is
// kept so the site still builds; pass --strict to fail instead.
import { existsSync } from "node:fs";
import { writeFile } from "node:fs/promises";
import type { ApiEvent, EventsSnapshot } from "../src/data/events.ts";
import { resolveApiBaseUrl } from "../src/lib/api-config.ts";

const strict = process.argv.includes("--strict");
const target = new URL("../src/data/events.json", import.meta.url);

if (existsSync(".env")) process.loadEnvFile(".env");
// Production builds are checked by vite.config.ts; here a local default is fine.
const base = resolveApiBaseUrl(
	process.env.VITE_API_BASE_URL || "http://localhost:8787/api/v1",
	false,
);

interface Page {
	data: { id: string; attributes: ApiEvent }[];
	links: { next: string | null };
}

function assertEvent(item: unknown): asserts item is Page["data"][number] {
	const event = (item as { attributes?: Partial<ApiEvent> })?.attributes;
	if (
		typeof event?.slug !== "string" ||
		typeof event.title !== "string" ||
		typeof event.starts_at !== "string" ||
		typeof event.ends_at !== "string" ||
		typeof event.timezone !== "string" ||
		typeof event.venue?.label !== "string" ||
		!Array.isArray(event.agenda)
	) {
		throw new Error(`Unexpected event shape: ${JSON.stringify(item)}`);
	}
}

async function fetchAll(): Promise<EventsSnapshot["data"]> {
	const events: EventsSnapshot["data"] = [];
	let url: string | null = `${base}/events/?page[size]=100`;
	while (url) {
		const res = await fetch(url, {
			headers: { Accept: "application/vnd.api+json" },
			signal: AbortSignal.timeout(15_000),
		});
		if (!res.ok) throw new Error(`${url} returned ${res.status}`);
		const page = (await res.json()) as Page;
		for (const item of page.data) assertEvent(item);
		events.push(...page.data.map(({ id, attributes }) => ({ id, attributes })));
		url = page.links.next;
	}
	return events;
}

try {
	const data = await fetchAll();
	const snapshot: EventsSnapshot = {
		generatedAt: new Date().toISOString(),
		data,
	};
	await writeFile(target, `${JSON.stringify(snapshot, null, "\t")}\n`);
	console.log(`Saved ${data.length} events from ${base}`);
} catch (error) {
	if (strict) throw error;
	console.warn(
		`Couldn't fetch events from ${base} (${(error as Error).message}). Keeping the saved src/data/events.json.`,
	);
}
