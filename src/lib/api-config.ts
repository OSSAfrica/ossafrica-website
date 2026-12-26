export function resolveApiBaseUrl(
	value: string | undefined,
	production: boolean,
) {
	const baseUrl = value?.trim().replace(/\/+$/, "");
	if (!baseUrl) {
		throw new Error(
			"VITE_API_BASE_URL must be configured before building the site.",
		);
	}

	const url = new URL(baseUrl);
	if (url.protocol !== "https:" && url.protocol !== "http:") {
		throw new Error("VITE_API_BASE_URL must be an HTTP or HTTPS URL.");
	}
	const hostname = url.hostname.toLowerCase();
	if (
		production &&
		(url.protocol !== "https:" ||
			hostname === "localhost" ||
			hostname.endsWith(".localhost") ||
			hostname.startsWith("127.") ||
			hostname === "[::1]" ||
			hostname === "0.0.0.0")
	) {
		throw new Error(
			"Production VITE_API_BASE_URL must use a public HTTPS endpoint.",
		);
	}
	return baseUrl;
}
