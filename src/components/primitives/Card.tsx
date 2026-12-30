import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export const cardClass =
	"bg-white border border-input p-6 md:p-8 flex flex-col gap-4";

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
