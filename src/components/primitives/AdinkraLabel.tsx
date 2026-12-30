import type { AdinkraSymbol } from "@/data/adinkra";

/** What a symbol is called and what it means, like the label in a museum. */
export default function AdinkraLabel({
	symbol,
	short = false,
}: {
	symbol: AdinkraSymbol;
	/** Leaves out what it stands for, when the text next to it says so. */
	short?: boolean;
}) {
	return (
		<figcaption className="border-l-2 border-primary pl-3 text-sm leading-snug italic">
			<a
				href={symbol.url}
				target="_blank"
				rel="noopener noreferrer"
				lang="tw"
				className="text-primary-strong underline-offset-4 hover:underline"
			>
				{symbol.name}
			</a>
			<span className="mt-1 block text-text-primary">
				“{symbol.translation}”{!short && `, for ${symbol.meaning}`}
			</span>
		</figcaption>
	);
}
