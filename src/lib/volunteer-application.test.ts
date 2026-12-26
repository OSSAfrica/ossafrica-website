import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { onRequestPost } from "../../functions/api/volunteer";
import { normalizeLink, validateApplication } from "./volunteer-application";

const valid = {
	id: "3f2b8c1e-5d4a-4f6b-9c7d-1a2b3c4d5e6f",
	fullName: " Ama Test ",
	email: "ama@example.com",
	country: "Ghana",
	role: "Event Organiser",
	hours: "1-2 hours",
	experience: "I run a local meetup.",
	discord: "",
	linkedin: "",
	github: "",
	links: [],
	adult: true,
	consent: true,
};
const env = {
	VOLUNTEER_SHEET_URL: "https://sheet.example/exec",
	VOLUNTEER_SHEET_SECRET: "test-secret",
};

type Env = Parameters<typeof onRequestPost>[0]["env"];

function post(body: unknown, settings: Env = env) {
	return onRequestPost({
		request: new Request("https://ossafrica.org/api/volunteer", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: typeof body === "string" ? body : JSON.stringify(body),
		}),
		env: settings,
	});
}

function stubSheet(respond: () => Response | Promise<Response>) {
	const sheet = vi.fn(async (_url: string, _init: RequestInit) => respond());
	vi.stubGlobal("fetch", sheet);
	return sheet;
}

afterEach(() => {
	vi.unstubAllGlobals();
	vi.restoreAllMocks();
});

describe("validateApplication", () => {
	it("accepts a complete application and trims it", () => {
		const result = validateApplication(valid);
		expect(result.ok && result.application.fullName).toBe("Ama Test");
	});

	it("reports every missing required answer", () => {
		for (const input of [{}, null, "text", []]) {
			const result = validateApplication(input);
			expect(!result.ok && Object.keys(result.errors).sort()).toEqual([
				"adult",
				"consent",
				"country",
				"email",
				"experience",
				"fullName",
				"hours",
				"role",
			]);
		}
	});

	it.each([
		["email", "not-an-email"],
		["country", "Atlantis"],
		["role", "President"],
		["hours", "100 hours"],
		["experience", "x".repeat(2001)],
		["background", "x".repeat(2001)],
		["adult", "true"],
		["consent", false],
	])("rejects a bad %s", (field, value) => {
		const result = validateApplication({ ...valid, [field]: value });
		expect(!result.ok && Object.keys(result.errors)).toEqual([field]);
	});
});

describe("links", () => {
	it.each([
		["ama", "github.com", "https://github.com/ama"],
		["@ama", "github.com", "https://github.com/ama"],
		["www.github.com/ama", "github.com", "https://www.github.com/ama"],
		[
			"gh.linkedin.com/in/ama",
			"linkedin.com/in",
			"https://gh.linkedin.com/in/ama",
		],
		["https://github.com", "github.com", null],
		["https://notgithub.com/ama", "github.com", null],
		["ama.dev/work", undefined, "https://ama.dev/work"],
		["my site", undefined, null],
		["portfolio", undefined, null],
		["javascript:alert(1)", undefined, null],
	])("reads %s on %s as %s", (value, profile, expected) => {
		expect(normalizeLink(value, profile)).toBe(expected);
	});

	it("points to the exact extra link that is wrong", () => {
		const result = validateApplication({
			...valid,
			links: ["ama.dev", "", "nope"],
		});
		expect(!result.ok && Object.keys(result.errors)).toEqual(["link-2"]);
	});
});

describe("POST /api/volunteer", () => {
	it("sends the application and secret to the sheet", async () => {
		const sheet = stubSheet(() => Response.json({ ok: true }));
		const response = await post({
			...valid,
			linkedin: "ama-test",
			github: "https://github.com/ama",
			links: ["", "ama.dev"],
			extra: "ignored",
		});
		expect(response.status).toBe(200);
		expect(await response.json()).toEqual({ ok: true });
		expect(sheet).toHaveBeenCalledOnce();
		const [url, init] = sheet.mock.calls[0];
		expect(url).toBe(env.VOLUNTEER_SHEET_URL);
		expect(JSON.parse(String(init.body))).toEqual({
			secret: "test-secret",
			application: {
				id: valid.id,
				fullName: "Ama Test",
				email: valid.email,
				country: valid.country,
				role: valid.role,
				hours: valid.hours,
				experience: valid.experience,
				discord: "",
				link: "https://linkedin.com/in/ama-test\nhttps://github.com/ama\nhttps://ama.dev/",
				adult: true,
				consent: true,
			},
		});
	});

	it("puts both written answers in the Experience column", async () => {
		const sheet = stubSheet(() => Response.json({ ok: true }));
		await post({ ...valid, background: "Two years of meetups." });
		const { application } = JSON.parse(String(sheet.mock.calls[0][1].body));
		expect(application.experience).toBe(
			"I run a local meetup.\n\nRelevant experience: Two years of meetups.",
		);
	});

	it("only sends the Sheet script values it has a column for", async () => {
		const sheet = stubSheet(() => Response.json({ ok: true }));
		await post({
			...valid,
			background: "Some",
			team: "Events",
			links: ["a.dev"],
		});
		const { application } = JSON.parse(String(sheet.mock.calls[0][1].body));
		const script = readFileSync(
			"apps-script/volunteer-applications.gs",
			"utf8",
		);
		const used = new Set([...script.matchAll(/\ba\.(\w+)/g)].map((m) => m[1]));
		expect(Object.keys(application).sort()).toEqual([...used].sort());
	});

	it("accepts a full-length application in any script", async () => {
		const sheet = stubSheet(() => Response.json({ ok: true }));
		const long = "\u1200".repeat(2000);
		const response = await post({
			...valid,
			experience: long,
			background: long,
		});
		expect(response.status).toBe(200);
		expect(sheet).toHaveBeenCalledOnce();
	});

	it("refuses applications while they are closed", async () => {
		const sheet = stubSheet(() => Response.json({ ok: true }));
		const site = (body: string) => ({
			...env,
			ASSETS: { fetch: async () => new Response(body) },
		});
		const closed = await post(valid, site('{"open":false}'));
		expect(closed.status).toBe(403);
		expect(await closed.json()).toMatchObject({ closed: true });
		expect(sheet).not.toHaveBeenCalled();
		expect((await post(valid, site('{"open":true}'))).status).toBe(200);
		expect((await post(valid, site("<html>"))).status).toBe(200);
	});

	it("saves only after the spam check passes, when it is on", async () => {
		const settings = { ...env, TURNSTILE_SECRET_KEY: "turnstile-secret" };
		let check: () => Promise<Response>;
		const calls: string[] = [];
		vi.stubGlobal("fetch", async (url: string) => {
			calls.push(url);
			return url.includes("turnstile") ? check() : Response.json({ ok: true });
		});
		vi.spyOn(console, "error").mockImplementation(() => {});
		const withToken = { ...valid, turnstileToken: "token" };

		check = async () => Response.json({ success: true });
		expect((await post(valid, settings)).status).toBe(403);
		expect(calls).toEqual([]);
		check = async () => Response.json({ success: false });
		expect((await post(withToken, settings)).status).toBe(403);
		check = () => Promise.reject(new Error("offline"));
		expect((await post(withToken, settings)).status).toBe(403);
		expect(calls).not.toContain(env.VOLUNTEER_SHEET_URL);
		check = async () => Response.json({ success: true });
		expect((await post(withToken, settings)).status).toBe(200);
		expect(calls).toContain(env.VOLUNTEER_SHEET_URL);
	});

	it("does not save invalid, unreadable, oversized or bot applications", async () => {
		const sheet = stubSheet(() => Response.json({ ok: true }));
		expect((await post({ ...valid, email: "nope" })).status).toBe(400);
		expect((await post({ ...valid, id: "nope" })).status).toBe(400);
		expect((await post("{")).status).toBe(400);
		expect((await post("null")).status).toBe(400);
		expect((await post("x".repeat(30_001))).status).toBe(413);
		expect((await post({ ...valid, website: "spam" })).status).toBe(200);
		expect(sheet).not.toHaveBeenCalled();
	});

	it("only accepts JSON", async () => {
		const request = new Request("https://ossafrica.org/api/volunteer", {
			method: "POST",
			body: JSON.stringify(valid),
		});
		expect((await onRequestPost({ request, env })).status).toBe(415);
	});

	it("reports failure when the sheet did not confirm the row", async () => {
		const log = vi.spyOn(console, "error").mockImplementation(() => {});
		stubSheet(() => Response.json({ ok: false }));
		expect((await post(valid)).status).toBe(502);
		stubSheet(() => new Response("<html>Sign in</html>"));
		expect((await post(valid)).status).toBe(502);
		stubSheet(() => Promise.reject(new Error("offline")));
		expect((await post(valid)).status).toBe(502);
		expect((await post(valid, {})).status).toBe(503);
		expect(JSON.stringify(log.mock.calls)).not.toContain("ama@example.com");
	});
});
