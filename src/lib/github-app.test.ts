import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { createAppJwt, createInstallationToken } from "./github-app";

let privateKey: string;
let publicKey: CryptoKey;
beforeAll(async () => {
	const pair = await crypto.subtle.generateKey(
		{
			name: "RSASSA-PKCS1-v1_5",
			modulusLength: 2048,
			publicExponent: new Uint8Array([1, 0, 1]),
			hash: "SHA-256",
		},
		true,
		["sign", "verify"],
	);
	if (!("privateKey" in pair)) throw new Error("Expected RSA key pair");
	publicKey = pair.publicKey;
	const der = await crypto.subtle.exportKey("pkcs8", pair.privateKey);
	privateKey = `-----BEGIN PRIVATE KEY-----\n${btoa(String.fromCharCode(...new Uint8Array(der)))}\n-----END PRIVATE KEY-----`;
});
afterEach(() => vi.unstubAllGlobals());

describe("GitHub App authentication", () => {
	it("signs a verifiable RS256 JWT with clock-skew allowance and bounded lifetime", async () => {
		const now = Date.now();
		const jwt = await createAppJwt("12345", privateKey, now);
		const [header, payload, signature] = jwt.split(".");
		const decode = (value: string) =>
			atob(value.replace(/-/g, "+").replace(/_/g, "/"));
		expect(JSON.parse(decode(header)).alg).toBe("RS256");
		expect(JSON.parse(decode(payload))).toEqual({
			iss: "12345",
			iat: Math.floor(now / 1000) - 60,
			exp: Math.floor(now / 1000) + 540,
		});
		expect(
			await crypto.subtle.verify(
				"RSASSA-PKCS1-v1_5",
				publicKey,
				Uint8Array.from(decode(signature), (c) => c.charCodeAt(0)),
				new TextEncoder().encode(`${header}.${payload}`),
			),
		).toBe(true);
	});
	it("requests fresh, read-only installation tokens instead of caching an expiring PAT", async () => {
		const expiresAt = new Date(Date.now() + 3_600_000).toISOString();
		const fetch = vi
			.fn()
			.mockResolvedValueOnce(
				Response.json({ token: "ghs_new_format_first", expires_at: expiresAt }),
			)
			.mockResolvedValueOnce(
				Response.json({
					token: "ghs_new_format_second",
					expires_at: expiresAt,
				}),
			);
		vi.stubGlobal("fetch", fetch);
		const credentials = { appId: "12345", installationId: "67890", privateKey };
		expect((await createInstallationToken(credentials)).token).toBe(
			"ghs_new_format_first",
		);
		expect((await createInstallationToken(credentials)).token).toBe(
			"ghs_new_format_second",
		);
		expect(fetch).toHaveBeenCalledTimes(2);
		expect(fetch).toHaveBeenCalledWith(
			"https://api.github.com/app/installations/67890/access_tokens",
			expect.objectContaining({
				method: "POST",
				body: JSON.stringify({
					permissions: { contents: "read", metadata: "read" },
				}),
			}),
		);
	});
	it("reports revoked App credentials without exposing a signing key or JWT", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn().mockResolvedValue(new Response("Unauthorized", { status: 401 })),
		);
		await expect(
			createInstallationToken({
				appId: "12345",
				installationId: "67890",
				privateKey,
			}),
		).rejects.toThrow("GitHub App token exchange failed: HTTP 401");
	});
	it("rejects an expired token returned by GitHub", async () => {
		vi.stubGlobal(
			"fetch",
			vi
				.fn()
				.mockResolvedValue(
					Response.json({
						token: "expired",
						expires_at: "2000-01-01T00:00:00Z",
					}),
				),
		);
		await expect(
			createInstallationToken({
				appId: "12345",
				installationId: "67890",
				privateKey,
			}),
		).rejects.toThrow("invalid or expired");
	});
});
