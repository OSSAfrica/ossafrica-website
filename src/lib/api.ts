import { resolveApiBaseUrl } from "./api-config";

export const API_BASE_URL = resolveApiBaseUrl(
	import.meta.env.VITE_API_BASE_URL,
	import.meta.env.PROD,
);

export async function fetchJson<T>(endpoint: string): Promise<T> {
	const response = await fetch(`${API_BASE_URL}${endpoint}`);
	if (!response.ok) {
		throw new Error(`API error: ${response.statusText}`);
	}
	return response.json();
}
