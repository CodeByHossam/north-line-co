"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Brand } from "./Brand";
import { cx } from "@/lib/cx";
import { headerLinks, type SiteRoute } from "@/lib/site";
import {
  Home,
  Wrench,
  Building2,
  GitBranch,
  ShieldCheck,
  Users,
  Mail,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type NavTone = "onDark";

type SiteHeaderProps = {
  current: SiteRoute;
};

const focusOnDark =
  "focus-visible:ring-tectonic-on focus-visible:ring-offset-2 focus-visible:ring-offset-tectonic-low";

const navToneStyles: Record<NavTone, string> = {
  onDark: cx(
    "border-transparent text-tectonic-secondary hover:text-tectonic-on",
    focusOnDark,
  ),
};

const currentToneStyles: Record<NavTone, string> = {
  onDark: cx(
    "border-transparent font-semibold text-tectonic-on underline decoration-action decoration-2 underline-offset-8",
    focusOnDark,
  ),
};

const contactStyles =
  "inline-flex min-h-10 items-center justify-center border border-tectonic-high bg-tectonic-container px-4 text-[14px] font-semibold text-tectonic-on no-underline transition-[background-color,border-color,color,transform] duration-base ease-crisp hover:border-action hover:bg-action hover:text-action-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-tectonic-on focus-visible:ring-offset-2 focus-visible:ring-offset-tectonic-low active:translate-y-px lg:text-[15px]";

const contactCurrentStyles = "border-action bg-action text-action-ink";

const contactOnDarkStyles = cx(
  "inline-flex min-h-11 items-center justify-center border border-action bg-action px-4 text-sm font-semibold text-action-ink no-underline transition-[background-color,border-color,color,transform] duration-base ease-crisp hover:border-action-hover hover:bg-action-hover focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-tectonic-on focus-visible:ring-offset-2 focus-visible:ring-offset-tectonic-low active:translate-y-px",
  focusOnDark,
);

const navIcons: Record<string, LucideIcon> = {
  "/": Home,
  "/services": Wrench,
  "/projects": Building2,
  "/process": GitBranch,
  "/about": Users,
};

export function SiteHeader({ current }: SiteHeaderProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenuAndReturnFocus = () => {
    if (detailsRef.current) detailsRef.current.open = false;
    summaryRef.current?.focus();
  };

  useEffect(() => {
    const details = detailsRef.current;
    if (!details) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && details.open) closeMenuAndReturnFocus();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (details.open && !details.contains(event.target as Node)) {
        details.open = false;
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <header
      id="top"
      className={cx(
        "relative z-40 text-tectonic-on transition-[background-color,backdrop-filter,border-color] duration-base ease-crisp",
        scrolled
          ? "border-b border-tectonic-highest bg-tectonic-night/75 backdrop-blur-md"
          : "border-b border-transparent bg-tectonic-night",
      )}
    >
      <div className="border-b border-tectonic-high bg-tectonic-low text-tectonic-on">
        <div className="container-shell flex min-h-8 items-center justify-between gap-4 text-[13px] leading-[1.45] text-tectonic-secondary">
          <span>Melaka · Central &amp; Southern Region</span>
          <span className="hidden font-mono text-xs sm:inline">
            Demonstration site · Melaka · Mon–Sat 8:30–5:30
          </span>
        </div>
      </div>

      <div className="container-shell flex min-h-[76px] items-center justify-between gap-6">
        <Brand tone="onDark" />

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-6 lg:gap-8">
            {headerLinks.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  label={item.label}
                  icon={navIcons[item.href]}
                  isCurrent={item.href === current}
                  tone="onDark"
                  className="inline-flex min-h-11 items-center text-[14px] lg:text-[15px]"
                />
              </li>
            ))}
          </ul>
        </nav>

        {current === ("/contact" as string) ? (
          <span
            aria-current="page"
            className={cx(
              contactStyles,
              contactCurrentStyles,
              "hidden md:inline-flex",
            )}
          >
            Contact
          </span>
        ) : (
          <Link
            href="/contact"
            prefetch={false}
            aria-current={current === ("/contact" as string) ? "page" : undefined}
            className={cx(
              contactStyles,
              current === ("/contact" as string) && contactCurrentStyles,
              "hidden md:inline-flex",
            )}
          >
            Contact
          </Link>
        )}

        <details ref={detailsRef} className="relative md:hidden">
          <summary
            ref={summaryRef}
            className="inline-flex min-h-11 cursor-pointer list-none items-center border border-tectonic-high bg-tectonic-container px-4 text-sm font-semibold text-tectonic-on no-underline transition-colors duration-base ease-crisp hover:border-action marker:content-none [&::-webkit-details-marker]:hidden"
          >
            Menu
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="ml-2 h-4 w-4 text-tectonic-secondary"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 6l4 4 4-4" />
            </svg>
          </summary>
          <nav
            aria-label="Mobile"
            className="absolute right-0 top-12 z-50 w-[min(20rem,calc(100vw_-_2.5rem))] border border-tectonic-high bg-tectonic-low p-5"
          >
            <ul className="flex flex-col gap-1">
              {headerLinks.map((item) => (
                <li key={item.href}>
                  <NavLink
                    href={item.href}
                    label={item.label}
                    icon={navIcons[item.href]}
                    isCurrent={item.href === current}
                    tone="onDark"
                    className="flex min-h-11 items-center py-3 text-base"
                    onNavigate={closeMenuAndReturnFocus}
                  />
                </li>
              ))}
            </ul>
            <span
              aria-current="page"
              className={cx(contactOnDarkStyles, "mt-4 w-full text-base")}
            >
              Contact
            </span>
          </nav>
        </details>
      </div>
    </header>
  );
}

type NavLinkProps = {
  href: string;
  label: string;
  icon?: LucideIcon;
  isCurrent: boolean;
  tone: NavTone;
  className?: string;
  onNavigate?: () => void;
};

function NavLink({
  href,
  label,
  icon: Icon,
  isCurrent,
  tone,
  className,
  onNavigate,
}: NavLinkProps) {
  const styles = cx(
    "border-b-2 py-1 font-medium transition-[border-color,color,text-decoration-color] duration-300 ease-crisp",
    isCurrent ? currentToneStyles[tone] : cx(navToneStyles[tone], "no-underline"),
    className,
  );

  const content = (
    <>
      {Icon ? <Icon className="h-4 w-4 shrink-0" aria-hidden="true" /> : null}
      <span>{label}</span>
    </>
  );

  if (isCurrent) {
    return (
      <span aria-current="page" className={cx(styles, "inline-flex items-center gap-2")}>
        {content}
      </span>
    );
  }

  return (
    <Link
      href={href}
      prefetch={false}
      aria-current={isCurrent ? "page" : undefined}
      onClick={onNavigate}
      className={cx(styles, "inline-flex items-center gap-2")}
    >
      {content}
    </Link>
  );
}
