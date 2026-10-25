import { describe, expect, it } from "vitest";
import { resolveApiBaseUrl } from "./api-config";

describe("API configuration", () => {
	it.each([undefined, "", "   "])(
		"rejects missing configuration: %s",
		(value) => {
			expect(() => resolveApiBaseUrl(value, true)).toThrow(
				"must be configured",
			);
		},
	);
	it.each([
		"http://localhost:8000/api/v1",
		"https://localhost/api/v1",
		"https://api.localhost/api/v1",
		"https://127.0.0.1/api/v1",
		"https://127.1/api/v1",
		"https://[::1]/api/v1",
		"https://0.0.0.0/api/v1",
		"http://ossafrica-api.onrender.com/api/v1",
	])("rejects unsafe production endpoint: %s", (value) => {
		expect(() => resolveApiBaseUrl(value, true)).toThrow(
			"public HTTPS endpoint",
		);
	});
	it("normalizes the configured production endpoint", () => {
		expect(
			resolveApiBaseUrl(" https://ossafrica-api.onrender.com/api/v1/ ", true),
		).toBe("https://ossafrica-api.onrender.com/api/v1");
	});
	it("allows an explicitly configured local development API", () => {
		expect(resolveApiBaseUrl("http://localhost:8000/api/v1", false)).toBe(
			"http://localhost:8000/api/v1",
		);
	});
});
