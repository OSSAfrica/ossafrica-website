// POST /api/volunteer: checks an application, then passes it to the Google
// Apps Script that adds it to the Sheet (apps-script/volunteer-applications.gs).
import {
	type VolunteerApplication,
	validateApplication,
} from "../../src/lib/volunteer-application.ts";

interface Env {
	VOLUNTEER_SHEET_URL?: string;
	VOLUNTEER_SHEET_SECRET?: string;
	/** Turns on the spam check. The site also needs VITE_TURNSTILE_SITE_KEY. */
	TURNSTILE_SECRET_KEY?: string;
	/** The website's own files. Cloudflare Pages provides it. */
	ASSETS?: { fetch: (url: URL) => Promise<Response> };
}

/**
 * Fits an application to the Sheet's columns, which the form can change without
 * touching: links share the Link column, and both written answers share the
 * Experience column.
 */
function toSheetRow({
	linkedin,
	github,
	links,
	experience,
	background,
	...rest
}: VolunteerApplication) {
	return {
		...rest,
		experience: background
			? `${experience}\n\nRelevant experience: ${background}`
			: experience,
		link: [linkedin, github, ...links].filter(Boolean).join("\n"),
	};
}

/**
 * Whether this build of the site has applications open. vite.config.ts writes
 * the file from the same setting that shows the form. Local development has no
 * such file and counts as open.
 */
async function applicationsClosed(request: Request, env: Env) {
	try {
		const url = new URL("/volunteer-status.json", request.url);
		const response = await env.ASSETS?.fetch(url);
		const status = (await response?.json()) as { open?: boolean } | undefined;
		return status?.open === false;
	} catch {
		return false;
	}
}

async function passesSpamCheck(token: unknown, secret: string) {
	if (typeof token !== "string" || !token) return false;
	const response = await fetch(
		"https://challenges.cloudflare.com/turnstile/v0/siteverify",
		{
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ secret, response: token }),
			signal: AbortSignal.timeout(10_000),
		},
	);
	const result = (await response.json()) as { success?: boolean };
	return result.success === true;
}

const MAX_BODY_BYTES = 30_000;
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

	if (await applicationsClosed(request, env))
		return reply(403, {
			error: "Applications are closed right now.",
			closed: true,
		});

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

	if (env.TURNSTILE_SECRET_KEY) {
		const passed = await passesSpamCheck(
			input.turnstileToken,
			env.TURNSTILE_SECRET_KEY,
		).catch(() => {
			console.error("The spam check could not be reached");
			return false;
		});
		if (!passed)
			return reply(403, { error: "The spam check did not pass.", spam: true });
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
