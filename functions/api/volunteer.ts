// POST /api/volunteer: checks an application, then passes it to the Google
// Apps Script that adds it to the Sheet (apps-script/volunteer-applications.gs).
import {
	type VolunteerApplication,
	validateApplication,
} from "../../src/lib/volunteer-application.ts";

interface Env {
	VOLUNTEER_SHEET_URL?: string;
	VOLUNTEER_SHEET_SECRET?: string;
}

/** The Sheet has one Link column, so put each link on its own line in it. */
function toSheetRow({
	linkedin,
	github,
	links,
	...rest
}: VolunteerApplication) {
	return {
		...rest,
		link: [linkedin, github, ...links].filter(Boolean).join("\n"),
	};
}

const MAX_BODY_BYTES = 20_000;
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

function reply(status: number, body: object) {
	return Response.json(body, {
		status,
		headers: { "Cache-Control": "no-store" },
	});
}

export async function onRequestPost({
	request,
	env,
}: {
	request: Request;
	env: Env;
}): Promise<Response> {
	// Other websites cannot send JSON here without a CORS check, which we refuse.
	if (!request.headers.get("content-type")?.startsWith("application/json"))
		return reply(415, { error: "Send the application as JSON." });

	const body = await request.text();
	if (new TextEncoder().encode(body).length > MAX_BODY_BYTES)
		return reply(413, { error: "The application is too long." });

	let input: Record<string, unknown>;
	try {
		input = JSON.parse(body);
	} catch {
		return reply(400, { error: "The application could not be read." });
	}

	// People never see the "website" field, so anything in it came from a bot.
	// Answer as if it worked, so the bot has no reason to adapt.
	if (input?.website) return reply(200, { ok: true });

	const result = validateApplication(input);
	if (!result.ok) return reply(400, { errors: result.errors });
	if (!UUID.test(result.application.id))
		return reply(400, { error: "The application could not be read." });

	if (!env.VOLUNTEER_SHEET_URL || !env.VOLUNTEER_SHEET_SECRET) {
		console.error("Volunteer sheet is not configured");
		return reply(503, { error: "Applications are unavailable right now." });
	}

	try {
		const response = await fetch(env.VOLUNTEER_SHEET_URL, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				secret: env.VOLUNTEER_SHEET_SECRET,
				application: toSheetRow(result.application),
			}),
			signal: AbortSignal.timeout(20_000),
		});
		// Apps Script answers 200 even when it fails, so check its own result.
		const saved = (await response.json()) as { ok?: boolean };
		if (!response.ok || saved?.ok !== true)
			throw new Error(`Sheet refused the row (HTTP ${response.status})`);
	} catch (error) {
		// Never log the application itself: it holds personal details.
		console.error(
			"Volunteer application was not saved:",
			error instanceof Error ? error.message : "unknown error",
		);
		return reply(502, { error: "Your application could not be saved." });
	}

	return reply(200, { ok: true });
}
