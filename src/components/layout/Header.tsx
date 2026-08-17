import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import transparentLogo from "@/assets/images/logo-transparent.png";
import OSSButton from "@/components/primitives/OSSButton";

const NavLinks = [
  { name: "About Us", href: "/about-us" },
  { name: "Projects", href: "/projects" },
  { name: "Community", href: "/community" },
  // { name: "Resources", href: "/resources" },
  { name: "Events", href: "/events" },
];

function JoinOurNetwork({ onClick }: { onClick?: () => void }) {
  return (
    <OSSButton
      href="https://discord.gg/PfqjfXxYzh"
      onClick={onClick}
      className="bg-primary/10 text-primary px-6 py-3 outline outline-primary hover:bg-primary/20 text-sm"
    >
      Join Us
    </OSSButton>
  );
}

function NavList() {
  const { location } = useRouterState();
  return (
    <ul className="flex gap-8">
      {NavLinks.map((item) => {
        const isActive = location.pathname === item.href;
        return (
          <li key={item.name}>
            <Link
              to={item.href}
              className={`relative text-sm font-medium pb-1 transition-colors duration-200 hover:text-primary ${
                isActive
                  ? "text-primary after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-primary after:content-[''] after:rounded-full"
                  : "text-nav-text"
              }`}
            >
              {item.name}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Rendered via React Portal directly into document.body so it escapes
 * any CSS stacking context created by transform/transition on ancestor elements
 * (e.g. the sticky header wrapper's `transition-transform` in MainLayout).
 */
function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { location } = useRouterState();

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return createPortal(
    <div
      role="dialog"
      aria-modal={open}
      aria-hidden={!open}
      aria-label="Navigation menu"
      className={`fixed top-0 left-0 right-0 z-9999 flex flex-col bg-background shadow-2xl font-ibm-plex-mono transition-all duration-300 ease-in-out lg:hidden ${
        open
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 -translate-y-2 pointer-events-none"
      }`}
    >
      {/* Header row — mirrors the real header */}
      <div
        className="flex items-center justify-between px-6 h-20 border-b border-border/15 shrink-0">
        <Link to="/" onClick={onClose} className="shrink-0">
          <img src={transparentLogo} alt="OSSAfrica logo" width="100px"/>
        </Link>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="p-2 rounded-md hover:bg-primary/10 transition-colors duration-200"
        >
          <X size={24} className="text-primary"/>
        </button>
      </div>

      {/* Nav links */}
      <nav className="flex-1 overflow-y-auto">
        <ul className="px-6">
          {NavLinks.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <li
                key={item.name}
                className="border-b border-border/10 last:border-0"
              >
                <Link
                  to={item.href}
                  onClick={onClose}
                  className={`flex items-center justify-between py-5 text-sm tracking-wide transition-colors duration-150 ${
                    isActive
                      ? "text-primary"
                      : "text-nav-text hover:text-primary"
                  }`}
                >
                  <span>{item.name}</span>
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-primary shrink-0"/>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* CTA */}
      <div className="px-6 pb-8 pt-4 border-t border-border/10 shrink-0">
        <JoinOurNetwork onClick={onClose}/>
      </div>
    </div>,
    document.body,
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="flex items-center justify-between bg-background text-nav-text font-ibm-plex-mono relative z-50 h-20">
      {/* Logo */}
      <Link to="/" className="shrink-0">
        <img src={transparentLogo} alt="OSSAfrica logo" width="100px"/>
      </Link>

      {/* Desktop nav */}
      <nav className="hidden lg:block">
        <NavList/>
      </nav>

      {/* Desktop CTA */}
      <div className="hidden lg:block">
        <JoinOurNetwork/>
      </div>

      {/* Hamburger */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        className="lg:hidden ml-auto p-2 rounded-md hover:bg-primary/10 transition-colors duration-200"
      >
        <Menu size={26} className="text-primary"/>
      </button>

      <MobileMenu open={open} onClose={() => setOpen(false)}/>
    </header>
  );
}
