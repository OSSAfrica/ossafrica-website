import type { ReactNode } from "react";
import AdinkraImage from "@/components/primitives/AdinkraImage";
import AdinkraLabel from "@/components/primitives/AdinkraLabel";
import Container from "@/components/primitives/Container";
import type { AdinkraSymbol } from "@/data/adinkra";

/** The top of every page except the home page. */
export default function PageHeader({
	title,
	description,
	action,
	symbol,
	cloth,
}: {
	title: ReactNode;
	description?: ReactNode;
	/** The main thing to do on this page. */
	action?: ReactNode;
	/** An Adinkra symbol that says what the page is about. */
	symbol?: AdinkraSymbol;
	/** Shows a kente strip in place of the logo one, with this text about it. */
	cloth?: ReactNode;
}) {
	return (
		<header>
			<Container className="flex flex-col justify-between gap-8 py-12 md:flex-row md:items-center md:py-16">
				<div className="flex min-w-0 flex-col items-start gap-6">
					<h1 className="type-title max-w-5xl text-dirt-color wrap-anywhere">
						{title}
					</h1>
					{description && (
						<p className="type-lead max-w-2xl text-pretty text-text-primary">
							{description}
						</p>
					)}
					{action}
				</div>
				{symbol && (
					<div className="flex shrink-0 items-center gap-4 md:w-56 md:flex-col md:items-start md:gap-5">
						<div className="size-16 shrink-0 md:size-48">
							<AdinkraImage symbol={symbol} />
						</div>
						<AdinkraLabel symbol={symbol} />
					</div>
				)}
			</Container>
			{cloth ? (
				<>
					<div aria-hidden="true" className="kente h-16 md:h-24" />
					<Container>
						<p className="type-small mt-4 text-text-primary">{cloth}</p>
					</Container>
				</>
			) : (
				<div aria-hidden="true" className="weave h-6 md:h-10" />
			)}
		</header>
	);
}
