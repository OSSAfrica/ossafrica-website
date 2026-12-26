import { isOpen } from "./volunteer-switch";

// Vite reads this when it builds the site. Missing or non-true values keep the
// applications closed and point people to Discord.
export const VOLUNTEER_APPLICATIONS_OPEN = isOpen(
	import.meta.env.VITE_VOLUNTEER_APPLICATIONS_OPEN,
);

/** Cloudflare Turnstile's public key. Without it the spam check is off. */
export const TURNSTILE_SITE_KEY: string =
	import.meta.env.VITE_TURNSTILE_SITE_KEY?.trim() ?? "";
