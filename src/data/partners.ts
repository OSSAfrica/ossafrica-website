// Partners shown in the "Our Partners & Collaborators" strip on the home page,
// in the order listed here.
//
// To add a partner:
//   1. Save the logo in src/assets/partners/, named after the partner in
//      kebab-case (e.g. "open-source-initiative.svg"). SVG or a PNG with a
//      transparent background works best, at least 800px wide.
//   2. Import it below and add an entry to PARTNERS.
//   3. Run `pnpm test` — it checks every entry is complete.
import akwannyaHub from "@/assets/partners/akwannya-hub.png";
import codetopiaCommunity from "@/assets/partners/codetopia-community.png";

export interface Partner {
	/** Organisation name; also used for the logo's alt text. */
	name: string;
	/** Their website (https). */
	url: string;
	/** Imported logo from src/assets/partners/. */
	logo: string;
}

export const PARTNERS: Partner[] = [
	{
		name: "Codetopia Community",
		url: "https://community.codetopia.org",
		logo: codetopiaCommunity,
	},
	{
		name: "Akwannya Hub",
		url: "https://akwannya-hub.org",
		logo: akwannyaHub,
	},
];
