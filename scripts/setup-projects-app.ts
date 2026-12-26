import { createPrivateKey, randomBytes, timingSafeEqual } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { createAppJwt } from "../src/lib/github-app.ts";

// One-time, loopback-only GitHub manifest handshake. Secrets go directly into
// ignored files, never into the browser, terminal output, or repository.
const randomSecret = () =>
	Array.from(randomBytes(32), (byte) =>
		byte.toString(16).padStart(2, "0"),
	).join("");
const state = randomSecret();
const origin = "http://127.0.0.1:4319";
const secretPath = new URL(
	"../workers/projects/.secrets.json",
	import.meta.url,
);
const devPath = new URL("../workers/projects/.dev.vars", import.meta.url);
const saved: Record<string, string> = JSON.parse(
	await readFile(secretPath, "utf8").catch(() =>
		JSON.stringify({ REFRESH_SECRET: randomSecret() }),
	),
);
const manifest = {
	name: "OSSAfrica Project Reader",
	url: "https://ossafrica.org",
	description:
		"Read public project metadata and documentation for ossafrica.org. No write access.",
	redirect_url: `${origin}/callback`,
	setup_url: `${origin}/installed?state=${state}`,
	public: false,
	hook_attributes: {
		url: "https://ossafrica.org/github-app-unused",
		active: false,
	},
	default_permissions: { contents: "read", metadata: "read" },
	default_events: [],
};
async function save() {
	await writeFile(secretPath, `${JSON.stringify(saved, null, 2)}\n`, {
		mode: 0o600,
	});
	await writeFile(
		devPath,
		`${Object.entries(saved)
			.map(([key, value]) => `${key}=${JSON.stringify(value)}`)
			.join("\n")}\n`,
		{ mode: 0o600 },
	);
}
function validState(candidate: string | null): boolean {
	const provided = Buffer.from(candidate ?? "");
	const expected = Buffer.from(state);
	return (
		provided.byteLength === expected.byteLength &&
		timingSafeEqual(provided, expected)
	);
}
const server = createServer(async (request, response) => {
	response.setHeader("Cache-Control", "no-store");
	response.setHeader("Referrer-Policy", "no-referrer");
	response.setHeader(
		"Content-Security-Policy",
		"default-src 'none'; form-action https://github.com; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'",
	);
	response.setHeader("Content-Type", "text/html; charset=utf-8");
	const url = new URL(request.url ?? "/", origin);
	if (request.method !== "GET" || !validState(url.searchParams.get("state"))) {
		response.writeHead(403);
		response.end("Invalid setup session.");
		return;
	}
	try {
		if (url.pathname === "/") {
			const escaped = JSON.stringify(manifest)
				.replace(/&/g, "&amp;")
				.replace(/"/g, "&quot;")
				.replace(/</g, "&lt;");
			response.end(
				`<!doctype html><title>OSSAfrica project reader setup</title><main style="font:18px system-ui;max-width:700px;margin:60px auto;padding:24px"><h1>Connect the OSSAfrica Project Reader</h1><p>This creates a private GitHub App owned by OSSAfrica, with read-only Contents and Metadata access. It has no write permissions and no active webhooks.</p><p>GitHub will ask you to create the App and then install it. The generated key stays on this computer and will be uploaded as a Cloudflare secret.</p><form method="post" action="https://github.com/organizations/OSSAfrica/settings/apps/new?state=${state}"><input type="hidden" name="manifest" value="${escaped}"><button>Create GitHub App</button></form></main>`,
			);
		} else if (url.pathname === "/callback") {
			const code = url.searchParams.get("code");
			if (!code || !/^[\da-f]+$/i.test(code))
				throw new Error("Missing GitHub registration code");
			const result = await fetch(
				`https://api.github.com/app-manifests/${code}/conversions`,
				{
					method: "POST",
					headers: {
						Accept: "application/vnd.github+json",
						"User-Agent": "ossafrica-project-setup",
					},
					signal: AbortSignal.timeout(15000),
				},
			);
			if (!result.ok)
				throw new Error(
					`App registration exchange returned HTTP ${result.status}`,
				);
			const app = (await result.json()) as {
				id: number;
				slug: string;
				pem: string;
				permissions: Record<string, string>;
			};
			if (
				!app.id ||
				!/^[\w-]+$/.test(app.slug) ||
				Object.entries(app.permissions).some(
					([name, access]) =>
						!["contents", "metadata"].includes(name) || access !== "read",
				)
			)
				throw new Error("GitHub App has unexpected permissions");
			saved.GITHUB_APP_ID = String(app.id);
			saved.GITHUB_APP_PRIVATE_KEY = createPrivateKey(app.pem)
				.export({ format: "pem", type: "pkcs8" })
				.toString();
			await save();
			console.log(
				`GitHub App created: ${app.slug} (ID ${app.id}); key saved securely. Waiting for installation.`,
			);
			response.writeHead(303, {
				Location: `https://github.com/apps/${app.slug}/installations/new`,
			});
			response.end();
		} else if (url.pathname === "/installed") {
			const installationId = url.searchParams.get("installation_id");
			if (
				!installationId ||
				!/^\d+$/.test(installationId) ||
				!saved.GITHUB_APP_ID ||
				!saved.GITHUB_APP_PRIVATE_KEY
			)
				throw new Error("Missing App or installation information");
			const jwt = await createAppJwt(
				saved.GITHUB_APP_ID,
				saved.GITHUB_APP_PRIVATE_KEY,
			);
			const result = await fetch(
				`https://api.github.com/app/installations/${installationId}`,
				{
					headers: {
						Accept: "application/vnd.github+json",
						Authorization: `Bearer ${jwt}`,
						"User-Agent": "ossafrica-project-setup",
					},
					signal: AbortSignal.timeout(15000),
				},
			);
			if (!result.ok)
				throw new Error(
					`Installation verification returned HTTP ${result.status}`,
				);
			const installation = (await result.json()) as {
				app_id: number;
				account: { login: string };
			};
			if (
				String(installation.app_id) !== saved.GITHUB_APP_ID ||
				installation.account.login.toLowerCase() !== "ossafrica"
			)
				throw new Error("Install this App under OSSAfrica");
			saved.GITHUB_APP_INSTALLATION_ID = installationId;
			await save();
			console.log(
				`GitHub App installation verified: ${installationId}. Credentials are ready for Cloudflare.`,
			);
			response.end(
				"<!doctype html><title>GitHub App connected</title><h1>GitHub App connected</h1><p>Setup is complete. You can return to Codex; no keys or tokens need to be copied.</p>",
			);
		} else {
			response.writeHead(404);
			response.end("Not found");
		}
	} catch (error) {
		console.error(error instanceof Error ? error.message : "App setup failed");
		response.writeHead(500);
		response.end(
			"Setup failed. Return to Codex for the diagnostic; no secret was displayed.",
		);
	}
});
server.listen(4319, "127.0.0.1", () =>
	console.log(`GitHub App setup: ${origin}/?state=${state}`),
);
