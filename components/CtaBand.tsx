import { ActionLink } from "./ActionLink";

type CtaBandProps = {
  id: string;
  title: string;
  description: string;
  href: string;
  actionLabel: string;
};

export function CtaBand({
  id,
  title,
  description,
  href,
  actionLabel,
}: CtaBandProps) {
  return (
    <section
      aria-labelledby={id}
      className="border-t border-tectonic-highest bg-tectonic-low text-tectonic-on py-16 md:py-20"
    >
      <div className="container-shell flex flex-col items-start justify-between gap-8 md:flex-row md:items-center md:gap-16">
        <div>
          <h2 id={id} className="text-section text-tectonic-on">
            {title}
          </h2>
          <p className="mt-4 max-w-[54ch] text-lede leading-relaxed text-tectonic-secondary">
            {description}
          </p>
        </div>
        <ActionLink href={href} variant="light" className="shrink-0">
          {actionLabel}
        </ActionLink>
      </div>
    </section>
  );
}
