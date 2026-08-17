import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type BaseProps = {
  children: ReactNode;
  className?: string;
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
  href?: never;
  onClick?: () => void;
  className?: string;
};

type OSSButtonProps = AsButton | AsAnchor | AsLink;

/**
 * OSSButton — base CTA component for the OSSAfrica website.
 *
 * No built-in visual variants. Pass all styling via `className`.
 * Renders as:
 *   - `<button>` when neither `href` nor `to` is provided
 *   - `<a>` when `href` is provided
 *   - TanStack `<Link>` when `to` is provided
 *
 * @example
 * <OSSButton href="/" className="bg-primary text-white px-4 py-2">
 *   Join Our Network
 * </OSSButton>
 */
export default function OSSButton(props: OSSButtonProps) {
  const { children, className = "", icon = true, ...rest } = props;

  const baseClass = `font-ibm-plex-mono font-bold inline-flex items-center gap-2 transition-colors duration-200 ${className}`;

  const content = (
    <>
      {children}
      {icon && <ArrowUpRight size={16}/>}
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
      <a className={baseClass} {...anchorRest} target="_blank">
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
