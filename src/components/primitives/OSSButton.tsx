import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type {
	AnchorHTMLAttributes,
	ButtonHTMLAttributes,
	ReactNode,
} from "react";
import { cn } from "@/lib/utils";

const VARIANTS = {
	/** The main action. */
	primary:
		"border-primary-strong bg-primary-strong text-white hover:border-dirt-color hover:bg-dirt-color",
	/** A secondary action. */
	outline:
		"border-primary-strong text-primary-strong hover:bg-primary-strong hover:text-white",
	/** The main action on a dark section. */
	light:
		"border-white bg-white text-dirt-color hover:border-footer-ossafrica hover:bg-footer-ossafrica",
	/** A secondary action on a dark section. */
	outlineLight:
		"border-white/60 text-white hover:border-white hover:bg-white/10",
};

const SIZES = {
	default: "min-h-11 px-5 py-2",
	small: "min-h-10 px-4 py-1.5",
};

type BaseProps = {
	children: ReactNode;
	className?: string;
	variant?: keyof typeof VARIANTS;
	/** Use "small" in the header and inside cards. */
	size?: keyof typeof SIZES;
	/** Show the ArrowUpRight icon on the right. Defaults to true. */
	icon?: boolean;
};

type AsButton = BaseProps &
	ButtonHTMLAttributes<HTMLButtonElement> & {
		href?: never;
		to?: never;
	};

type AsAnchor = BaseProps &
	AnchorHTMLAttributes<HTMLAnchorElement> & {
		href: string;
		to?: never;
	};

type AsLink = BaseProps & {
	to: string;
	/** The id of the part of the page to open at. */
	hash?: string;
	href?: never;
	onClick?: () => void;
	className?: string;
};

type OSSButtonProps = AsButton | AsAnchor | AsLink;

/**
 * The site's button. Pick a `variant`; use `className` only for layout.
 * Renders as a `<button>`, an `<a>` when `href` is given, or a TanStack
 * `<Link>` when `to` is given.
 *
 * @example
 * <OSSButton to="/projects" variant="outline">See Projects</OSSButton>
 */
export default function OSSButton(props: OSSButtonProps) {
	const {
		children,
		className,
		variant = "primary",
		size = "default",
		icon = true,
		...rest
	} = props;

	const baseClass = cn(
		"inline-flex w-fit cursor-pointer items-center justify-center gap-2 border font-ibm-plex-mono text-sm font-bold transition-colors duration-200 active:scale-[0.98]",
		SIZES[size],
		VARIANTS[variant],
		className,
	);

	const content = (
		<>
			{children}
			{icon && <ArrowUpRight size={16} />}
		</>
	);

	if ("to" in rest && rest.to) {
		const { to, onClick, ...linkRest } = rest as AsLink;
		return (
			<Link
				to={to}
				onClick={onClick}
				className={baseClass}
				{...(linkRest as object)}
			>
				{content}
			</Link>
		);
	}

	if ("href" in rest && rest.href) {
		const { ...anchorRest } = rest as AsAnchor;
		return (
			<a
				className={baseClass}
				rel="noopener noreferrer"
				{...anchorRest}
				target="_blank"
			>
				{content}
			</a>
		);
	}

	const { ...btnRest } = rest as AsButton;
	return (
		<button type="button" className={baseClass} {...btnRest}>
			{content}
		</button>
	);
}
