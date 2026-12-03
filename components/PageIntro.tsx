import type { ReactNode } from "react";
import { ResponsiveImage } from "./ResponsiveImage";

type PageIntroProps = {
  id: string;
  title: string;
  children: ReactNode;
  imageSrc?: string;
  imageAlt?: string;
};

export function PageIntro({
  id,
  title,
  children,
  imageSrc,
  imageAlt,
}: PageIntroProps) {
  const textColumn = (
    <div>
      <h1 id={id} className="max-w-[14ch] text-display text-tectonic-on">
        {title}
      </h1>
      <div className="mt-6 max-w-[58ch] space-y-4 text-lede leading-relaxed text-tectonic-secondary">
        {children}
      </div>
    </div>
  );

  return (
    <section
      aria-labelledby={id}
      className="border-b border-tectonic-highest bg-tectonic-night text-tectonic-on py-14 md:py-20"
    >
      <div
        className={
          imageSrc
            ? "container-shell grid gap-8 min-[861px]:grid-cols-[1.05fr_0.95fr] min-[861px]:items-center min-[861px]:gap-16"
            : "container-shell"
        }
      >
        {textColumn}
        {imageSrc ? (
          <figure className="m-0 border border-tectonic-highest bg-tectonic-lowest p-1">
            <ResponsiveImage
              src={imageSrc}
              alt={imageAlt ?? ""}
              className="aspect-[4/3] max-[860px]:aspect-[16/9]"
            />
          </figure>
        ) : null}
      </div>
    </section>
  );
}