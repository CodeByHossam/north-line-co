import type { ReactNode } from "react";

type StatementBandProps = {
  id: string;
  title: ReactNode;
  description: string;
  label?: string;
};

export function StatementBand({
  id,
  title,
  description,
  label,
}: StatementBandProps) {
  return (
    <section
      aria-labelledby={id}
      className="border-y border-tectonic-highest bg-tectonic-low text-tectonic-on py-16 md:py-24"
    >
      <div className="container-shell grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-16">
        <h2 id={id} aria-label={label} className="text-section leading-[1.02] text-tectonic-on">
          {title}
        </h2>
        <div className="md:flex md:h-full md:items-center md:border-l md:border-tectonic-high md:pl-10">
          <p className="max-w-[50ch] text-lede leading-relaxed text-tectonic-secondary">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
