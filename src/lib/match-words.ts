function words(text: string): string[] {
	return text
		.normalize("NFD")
		.replace(/\p{Diacritic}/gu, "")
		.toLowerCase()
		.split(/[^a-z0-9]+/)
		.filter(Boolean);
}

/**
 * Whether every word typed starts a word in the option, ignoring accents, so
 * "gha" finds Ghana but not Afghanistan.
 */
export function matchesWords(option: string, query: string): boolean {
	const optionWords = words(option);
	return words(query).every((typed) =>
		optionWords.some((word) => word.startsWith(typed)),
	);
}
