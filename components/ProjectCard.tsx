import { ResponsiveImage } from "./ResponsiveImage";
import { cx } from "@/lib/cx";

type ProjectCardProps = {
  title: string;
  description: string;
  meta: string;
  image: {
    src: string;
    alt: string;
  };
  className?: string;
};

export function ProjectCard({
  title,
  description,
  meta,
  image,
  className,
}: ProjectCardProps) {
  return (
    <article
      className={cx(
        "group flex h-full flex-col border border-tectonic-line bg-tectonic-sand-deep transition-colors duration-base ease-crisp hover:border-tectonic-container",
        className,
      )}
    >
      <div className="overflow-hidden border-b border-tectonic-line bg-tectonic-lowest">
        <ResponsiveImage
          src={image.src}
          alt={image.alt}
          className="aspect-[4/3] transition-transform duration-base ease-crisp group-hover:scale-[1.02]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-item text-tectonic-sand-ink">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-tectonic-muted">
          {description}
        </p>
        <p className="mt-auto pt-5 font-mono text-meta text-tectonic-muted">
          <span className="block border-t border-tectonic-line pt-4">{meta}</span>
        </p>
      </div>
    </article>
  );
}
