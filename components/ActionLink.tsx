import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type ActionVariant = "primary" | "secondary" | "text" | "light" | "outlineLight";
type ActionWeight = "normal" | "semibold" | "bold";

type ActionLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ActionVariant;
  weight?: ActionWeight;
  className?: string;
};

const baseStyles =
  "group inline-flex min-h-12 items-center justify-center gap-2 border px-6 text-sm tracking-[0.01em] no-underline transition-[background-color,border-color,color,transform] duration-base ease-crisp active:translate-y-px";

const weightStyles: Record<ActionWeight, string> = {
  normal: "font-normal",
  semibold: "font-semibold",
  bold: "font-bold",
};

const variantStyles: Record<ActionVariant, string> = {
  primary: cx(
    "border-action bg-action text-action-ink",
    "hover:border-action-hover hover:bg-action-hover hover:text-action-ink",
    "focus-visible:ring-4 focus-visible:ring-action focus-visible:ring-offset-2 focus-visible:ring-offset-tectonic-low",
  ),
  secondary: cx(
    "border-tectonic-line bg-tectonic-sand text-tectonic-ink",
    "hover:border-tectonic-container hover:bg-tectonic-container hover:text-tectonic-ink",
    "focus-visible:ring-4 focus-visible:ring-action focus-visible:ring-offset-2 focus-visible:ring-offset-tectonic-sand",
  ),
  text: cx(
    "min-h-11 border-transparent bg-transparent px-0 text-tectonic-ink underline decoration-2 underline-offset-[6px]",
    "hover:border-transparent hover:bg-transparent hover:text-tectonic-ink",
    "focus-visible:ring-4 focus-visible:ring-action focus-visible:ring-offset-2 focus-visible:ring-offset-tectonic-sand",
  ),
  light: cx(
    "border-action bg-action text-action-ink",
    "hover:border-action-hover hover:bg-action-hover hover:text-action-ink",
    "focus-visible:ring-4 focus-visible:ring-action focus-visible:ring-offset-2 focus-visible:ring-offset-tectonic-low",
  ),
  outlineLight: cx(
    "border-tectonic-on bg-transparent text-tectonic-on",
    "hover:border-tectonic-container hover:bg-tectonic-container hover:text-tectonic-on",
    "focus-visible:ring-4 focus-visible:ring-action focus-visible:ring-offset-2 focus-visible:ring-offset-tectonic-low",
  ),
};

export function ActionLink({
  href,
  children,
  variant = "primary",
  weight = "semibold",
  className,
}: ActionLinkProps) {
  return (
    <Link
      href={href}
      prefetch={false}
      className={cx(
        baseStyles,
        weightStyles[weight],
        variantStyles[variant],
        className,
      )}
    >
      <span>{children}</span>
      {variant === "text" ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="h-4 w-4 shrink-0 transition-transform duration-base ease-crisp group-hover:translate-x-0.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 8h10M9 4l4 4-4 4" />
        </svg>
      ) : null}
    </Link>
  );
}
