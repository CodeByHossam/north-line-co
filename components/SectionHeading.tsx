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
    <div className="mb-10">
      <h2
        id={id}
        className={cx("text-section", onTint ? "text-tectonic-ink" : "text-tectonic-on")}
      >
        {title}
      </h2>
      <div className="mt-6 max-w-[54ch]">
        <p
          className={cx(
            "max-w-[54ch]",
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
