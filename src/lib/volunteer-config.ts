// Vite reads this when it builds the site. Missing or non-true values keep the
// applications closed and point people to Discord.
export const VOLUNTEER_APPLICATIONS_OPEN =
	import.meta.env.VITE_VOLUNTEER_APPLICATIONS_OPEN?.trim().toLowerCase() ===
	"true";
