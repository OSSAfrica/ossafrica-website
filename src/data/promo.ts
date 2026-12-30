// The video on the home page. The New Year one shows until 15 January 2027,
// then the page changes back to the usual one by itself. Once that date has
// passed, the New Year entry and its two files can be deleted.
import newYear from "@/assets/video/new-year-2027.mp4";
import newYearPoster from "@/assets/video/new-year-2027-poster.jpg";
import promo from "@/assets/video/ossafrica-promo.mp4";
import promoPoster from "@/assets/video/ossafrica-promo-poster.jpg";

export interface Promo {
	src: string;
	/** The still shown before it plays. */
	poster: string;
	/** What the video shows, for people who can't see it. */
	label: string;
}

const NEW_YEAR_ENDS = Date.UTC(2027, 0, 15);

const NEW_YEAR: Promo = {
	src: newYear,
	poster: newYearPoster,
	label:
		"OSSAfrica's 2026: four open source projects, and an invitation to build with us in 2027",
};

const USUAL: Promo = {
	src: promo,
	poster: promoPoster,
	label: "OSSAfrica: what we do, what we're building, and how to join",
};

export function currentPromo(now = Date.now()): Promo {
	return now < NEW_YEAR_ENDS ? NEW_YEAR : USUAL;
}
