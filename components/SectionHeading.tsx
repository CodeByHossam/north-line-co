import { ActionLink } from "./ActionLink";
import { cx } from "@/lib/cx";

type SectionHeadingProps = {
  id: string;
  title: string;
  intro: string;
  onTint?: boolean;
  action?: {
    href: string;
    label: string;
  };
};

export function SectionHeading({
  id,
  title,
  intro,
  onTint = false,
  action,
}: SectionHeadingProps) {
  return (
    <div className="mb-12">
      <h2
        id={id}
        className={cx("text-section", onTint ? "text-tectonic-ink" : "text-tectonic-on")}
      >
        {title}
      </h2>
      <div className="mt-5 max-w-[56ch]">
        <p
          className={cx(
            "max-w-[56ch] text-lede leading-relaxed",
            onTint ? "text-tectonic-muted" : "text-tectonic-secondary",
          )}
        >
          {intro}
        </p>
        {action ? (
          <ActionLink href={action.href} variant="text" className="mt-3">
            {action.label}
          </ActionLink>
        ) : null}
      </div>
    </div>
  );
}
