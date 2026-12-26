import type { ComponentProps, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

export const cardClass =
	"card-art bg-white border border-border p-6 md:p-8 flex flex-col gap-4";

export default function Card({ className, ...props }: ComponentProps<"div">) {
	return <div className={cn(cardClass, className)} {...props} />;
}

/** The tinted square that holds a card's icon or logo. */
export function IconBox({ children }: { children: ReactNode }) {
	return (
		<div className="grid size-13 shrink-0 place-content-center bg-primary-soft text-primary [&>*]:size-7">
			{children}
		</div>
	);
}

/** A card with an icon, a title and a line of text. */
export function IconCard({
	Icon,
	title,
	description,
	className,
	children,
}: {
	Icon: ElementType;
	title: string;
	description: string;
	className?: string;
	children?: ReactNode;
}) {
	return (
		<Card className={className}>
			<IconBox>
				<Icon />
			</IconBox>
			<h3 className="type-card text-dirt-color">{title}</h3>
			<p className="type-body flex-1 text-text-primary">{description}</p>
			{children}
		</Card>
	);
}
