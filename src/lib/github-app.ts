export interface GitHubAppCredentials {
	appId: string;
	installationId: string;
	privateKey: string;
}

function base64url(bytes: Uint8Array): string {
	return btoa(String.fromCharCode(...bytes))
		.replace(/=/g, "")
		.replace(/\+/g, "-")
		.replace(/\//g, "_");
}

export async function createAppJwt(
	appId: string,
	privateKey: string,
	now = Date.now(),
): Promise<string> {
	if (!appId || !privateKey.includes("-----BEGIN PRIVATE KEY-----"))
		throw new Error(
			"GitHub App credentials missing or private key is not PKCS8; run projects:app:setup",
		);
	const keyBytes = Uint8Array.from(
		atob(privateKey.replace(/-----[^-]+-----/g, "").replace(/\s/g, "")),
		(c) => c.charCodeAt(0),
	);
	const key = await crypto.subtle.importKey(
		"pkcs8",
		keyBytes,
		{ name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
		false,
		["sign"],
	);
	const encode = (value: unknown) =>
		base64url(new TextEncoder().encode(JSON.stringify(value)));
	const seconds = Math.floor(now / 1000);
	const input = `${encode({ alg: "RS256", typ: "JWT" })}.${encode({ iat: seconds - 60, exp: seconds + 540, iss: appId })}`;
	const signature = await crypto.subtle.sign(
		"RSASSA-PKCS1-v1_5",
		key,
		new TextEncoder().encode(input),
	);
	return `${input}.${base64url(new Uint8Array(signature))}`;
}

export async function createInstallationToken(
	credentials: GitHubAppCredentials,
): Promise<{ token: string; expiresAt: string }> {
	if (!/^\d+$/.test(credentials.installationId))
		throw new Error(
			"GitHub App installation is not configured; complete projects:app:setup",
		);
	const jwt = await createAppJwt(credentials.appId, credentials.privateKey);
	const response = await fetch(
		`https://api.github.com/app/installations/${credentials.installationId}/access_tokens`,
		{
			method: "POST",
			headers: {
				Accept: "application/vnd.github+json",
				Authorization: `Bearer ${jwt}`,
				"X-GitHub-Api-Version": "2022-11-28",
				"User-Agent": "ossafrica-project-sync",
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				permissions: { contents: "read", metadata: "read" },
			}),
			signal: AbortSignal.timeout(15_000),
		},
	);
	if (!response.ok) {
		await response.body?.cancel();
		throw new Error(
			`GitHub App token exchange failed: HTTP ${response.status}`,
		);
	}
	const value = (await response.json()) as {
		token?: unknown;
		expires_at?: unknown;
	};
	if (
		typeof value.token !== "string" ||
		typeof value.expires_at !== "string" ||
		!Number.isFinite(Date.parse(value.expires_at)) ||
		Date.parse(value.expires_at) <= Date.now()
	)
		throw new Error("GitHub returned an invalid or expired installation token");
	return { token: value.token, expiresAt: value.expires_at };
}
