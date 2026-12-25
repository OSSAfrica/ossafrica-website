import { describe, expect, it } from "vitest";
import { COUNTRIES, countrySearchText } from "../data/countries";
import { matchesWords } from "./match-words";

const search = (query: string) =>
	COUNTRIES.filter((country) =>
		matchesWords(countrySearchText(country), query),
	);

describe("matchesWords", () => {
	it.each([
		["gha", ["Ghana"]],
		["ivory", ["Côte d'Ivoire"]],
		["cote", ["Côte d'Ivoire"]],
		["DRC", ["Congo, The Democratic Republic of the"]],
		["south korea", ["Korea, Republic of"]],
		["usa", ["United States"]],
		["turkey", ["Türkiye"]],
		["south af", ["South Africa"]],
		["zzz", []],
	])("finds countries for %s", (query, expected) => {
		expect(search(query)).toEqual(expected);
	});

	it("shows everything before anything is typed", () => {
		expect(search("")).toHaveLength(COUNTRIES.length);
	});
});
