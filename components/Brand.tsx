import Link from "next/link";
import { cx } from "@/lib/cx";

type BrandTone = "light" | "onDark";

type BrandProps = {
  className?: string;
  tone?: BrandTone;
};

const toneStyles: Record<BrandTone, { name: string; sub: string }> = {
  light: {
    name: "text-tectonic-ink",
    sub: "text-tectonic-muted",
  },
  onDark: {
    name: "text-tectonic-on",
    sub: "text-tectonic-secondary",
  },
};

export function Brand({ className, tone = "light" }: BrandProps) {
  const styles = toneStyles[tone];

  return (
    <Link
      href="/"
      prefetch={false}
      className={cx(
        "inline-flex items-baseline gap-1.5 no-underline transition-opacity duration-base ease-crisp hover:opacity-90",
        className,
      )}
    >
      <span
        className={cx(
          "font-display text-lg font-bold tracking-[0.04em]",
          styles.name,
        )}
      >
        NORTHLINE
      </span>
      <span
        className={cx(
          "font-body text-xs font-medium tracking-[0.06em]",
          styles.sub,
        )}
      >
        BUILD CO.
      </span>
    </Link>
  );
}