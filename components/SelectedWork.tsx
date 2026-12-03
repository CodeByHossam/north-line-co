import { ActionLink } from "./ActionLink";
import { ResponsiveImage } from "./ResponsiveImage";

type WorkEntry = {
  title: string;
  description: string;
  meta: string;
  image: {
    src: string;
    alt: string;
  };
};

const workEntries: readonly WorkEntry[] = [
  {
    title: "Waterfront structures",
    description:
      "Marine-edge works and public realm interfaces planned around tide, access, and long-term exposure.",
    meta: "Representative scope · Civic",
    image: {
      src: "/img/project-cranes.jpg",
      alt: "Cranes and earthworks across a waterfront site",
    },
  },
  {
    title: "Adaptive reuse",
    description:
      "New structure inside an existing frame, sequenced around what stays.",
    meta: "Representative scope · Workplace",
    image: {
      src: "/img/project-modern.jpg",
      alt: "A modern building under construction with exposed concrete",
    },
  },
  {
    title: "Community buildings",
    description: "Schools, halls, and shared spaces with clear access.",
    meta: "Representative scope · Community",
    image: {
      src: "/img/hero-site.jpg",
      alt: "Steel framing seen from ground level",
    },
  },
];

export function SelectedWork() {
  return (
    <div className="min-w-0">
      <div className="mt-8 grid grid-cols-2 gap-3">
        {workEntries.slice(0, 2).map((entry) => (
          <figure
            key={entry.title}
            className="m-0 border border-tectonic-line bg-tectonic-line p-1 shadow-card"
          >
            <ResponsiveImage
              src={entry.image.src}
              alt={entry.image.alt}
              className="aspect-[4/3]"
            />
            <figcaption className="mt-1 px-2 py-2 font-mono text-meta text-tectonic-muted">
              {entry.title}
            </figcaption>
          </figure>
        ))}
      </div>

      <ol className="mt-8 border-t border-tectonic-line-strong">
        {workEntries.map((entry) => (
          <li
            key={entry.title}
            className="grid gap-2 border-b border-tectonic-line py-4 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] sm:gap-5"
          >
            <h3 className="text-item font-semibold text-tectonic-ink">
              {entry.title}
            </h3>
            <div>
              <p className="text-base leading-relaxed text-tectonic-ink">
                {entry.description}
              </p>
              <p className="mt-2 font-mono text-meta text-tectonic-muted">
                {entry.meta}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <ActionLink href="/projects" variant="primary" className="mt-6">
        See all 12 projects
      </ActionLink>
    </div>
  );
}
