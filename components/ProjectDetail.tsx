import { ResponsiveImage } from "./ResponsiveImage";
import { cx } from "@/lib/cx";

type MediaPosition = "start" | "end";

type ProjectDetailProps = {
  title: string;
  facts: readonly {
    label: string;
    text: string;
  }[];
  meta: string;
  image: {
    src: string;
    alt: string;
  };
  mediaPosition?: MediaPosition;
};

const mediaOrderStyles: Record<MediaPosition, string> = {
  start: "",
  end: "md:order-2",
};

export function ProjectDetail({
  title,
  facts,
  meta,
  image,
  mediaPosition = "start",
}: ProjectDetailProps) {
  return (
    <article className="grid gap-8 md:grid-cols-2 md:items-center md:gap-16">
      <div className={mediaOrderStyles[mediaPosition]}>
        <ResponsiveImage
          src={image.src}
          alt={image.alt}
          className="aspect-[4/3] border border-tectonic-line bg-tectonic-lowest"
        />
      </div>
      <div className={cx(mediaPosition === "end" && "md:order-1")}>
        <h3 className="text-3xl text-tectonic-sand-ink">{title}</h3>
        <div className="mt-6 border-t border-tectonic-line">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="grid gap-2 border-b border-tectonic-line py-4 sm:grid-cols-[96px_1fr] sm:gap-6"
            >
              <span className="font-body text-[0.8125rem] font-medium text-tectonic-ink">
                {fact.label}
              </span>
              <p className="text-base leading-relaxed text-tectonic-muted">
                {fact.text}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-4 font-mono text-meta text-tectonic-muted">{meta}</p>
      </div>
    </article>
  );
}
