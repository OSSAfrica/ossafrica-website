import { useInView } from "framer-motion";
import { useRef } from "react";
import type { AdinkraSymbol } from "@/data/adinkra";

/**
 * An Adinkra symbol. Show its name and translation next to it: screen readers
 * skip the picture.
 */
export default function AdinkraImage({
	symbol,
	delay = 0,
}: {
	symbol: AdinkraSymbol;
	/** In milliseconds, to show a row one after another. */
	delay?: number;
}) {
	const ref = useRef<HTMLImageElement>(null);
	const seen = useInView(ref, { once: true, amount: 0.6 });
	return (
		<img
			ref={ref}
			src={symbol.image}
			alt=""
			data-seen={seen}
			style={{ animationDelay: `${delay}ms` }}
			className="adinkra-print size-full object-contain object-left"
		/>
	);
}
