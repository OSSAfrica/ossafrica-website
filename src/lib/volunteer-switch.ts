/** Only the exact value "true" opens applications. Also used by vite.config.ts. */
export function isOpen(setting: string | undefined): boolean {
	return setting?.trim().toLowerCase() === "true";
}
