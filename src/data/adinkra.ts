import akobenSvg from "@/assets/adinkra/akoben.svg";
import akomaNtoasoSvg from "@/assets/adinkra/akoma-ntoaso.svg";
import boaMeSvg from "@/assets/adinkra/boa-me-na-me-mmoa-wo.svg";
import ebanSvg from "@/assets/adinkra/eban.svg";
import crocodilesSvg from "@/assets/adinkra/funtumfunefu-denkyemfunefu.svg";
import neaOnnimSvg from "@/assets/adinkra/nea-onnim.svg";
import nkonsonkonsonSvg from "@/assets/adinkra/nkonsonkonson.svg";
import sankofaSvg from "@/assets/adinkra/sankofa.svg";

// Adinkra symbols of the Akan people of Ghana and Côte d'Ivoire.
// Source: Adinkra Symbols & Meanings (https://www.adinkrasymbols.org/). Its
// terms ask for a credit and a link: https://www.adinkrasymbols.org/pages/licensing/
// We only trimmed the empty edges of the drawings and set their colour.

export interface AdinkraSymbol {
	name: string;
	/** What the name says in English. */
	translation: string;
	/** What the symbol stands for. */
	meaning: string;
	image: string;
	/** Its page on adinkrasymbols.org. */
	url: string;
}

const page = (slug: string) =>
	`https://www.adinkrasymbols.org/symbols/${slug}/`;

export const ADINKRA = {
	eban: {
		name: "Eban",
		translation: "Fence",
		meaning: "safety and security",
		image: ebanSvg,
		url: page("eban"),
	},
	helpMe: {
		name: "Boa me na me mmoa wo",
		translation: "Help me and let me help you",
		meaning: "cooperation",
		image: boaMeSvg,
		url: page("boa-me-na-me-mmoa-wo"),
	},
	learn: {
		name: "Nea onnim no sua a, ohu",
		translation: "Who does not know can learn",
		meaning: "lifelong learning",
		image: neaOnnimSvg,
		url: page("nea-onnim"),
	},
	chain: {
		name: "Nkonsonkonson",
		translation: "Chain",
		meaning: "unity and community",
		image: nkonsonkonsonSvg,
		url: page("nkonsonkonson"),
	},
	warHorn: {
		name: "Akoben",
		translation: "War horn",
		meaning: "readiness and voluntarism",
		image: akobenSvg,
		url: page("akoben"),
	},
	sankofa: {
		name: "Sankofa",
		translation: "Go back and get it",
		meaning: "learning from the past to build for the future",
		image: sankofaSvg,
		url: page("sankofa"),
	},
	crocodiles: {
		name: "Funtumfunefu Denkyemfunefu",
		translation: "Conjoined crocodiles",
		meaning: "unity in diversity and a common destiny",
		image: crocodilesSvg,
		url: page("funtumfunefu-denkyemfunefu"),
	},
	hearts: {
		name: "Akoma ntoaso",
		translation: "Joining of hearts",
		meaning: "togetherness and unity",
		image: akomaNtoasoSvg,
		url: page("akoma-ntoaso"),
	},
} satisfies Record<string, AdinkraSymbol>;
