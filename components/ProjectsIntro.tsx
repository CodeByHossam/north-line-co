import { ActionLink } from "./ActionLink";
import { IMAGE_CREDITS_HREF } from "@/lib/site";
import {
  malaysiaProjects,
  representativeProjects,
  taiwanProjects,
} from "@/lib/content";

const recordKeys = [
  { label: "Scope type", note: "What the package covers" },
  { label: "Country", note: "Where it would be built" },
  { label: "Details pending", note: "What is still unverified" },
] as const;

export function ProjectsIntro() {
  return (
    <>
      <section aria-labelledby="projects-title" className="pt-14 md:pt-20">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
            <div>
              <h1 id="projects-title" className="max-w-[14ch] text-display text-surface-deep">
                Work, shown plainly
              </h1>
            </div>

            <div className="grid grid-cols-3 gap-px border border-surface-line bg-surface-line">
              {[
                { value: representativeProjects.length, label: "Total entries" },
                { value: malaysiaProjects.length, label: "Malaysia" },
                { value: taiwanProjects.length, label: "Taiwan" },
              ].map((stat) => (
                <div key={stat.label} className="bg-surface-raised p-5">
                  <p className="font-mono text-2xl font-semibold tabular-nums text-block">
                    {String(stat.value).padStart(2, "0")}
                  </p>
                  <p className="mt-1 text-xs text-surface-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-8 border-t border-surface-line pt-8 min-[861px]:grid-cols-2 min-[861px]:gap-16">
            <p className="max-w-[54ch] text-surface-muted">
              This page holds {representativeProjects.length} representative
              project entries: six in Malaysia and six in Taiwan. They are scope
              studies, not verified client histories.
            </p>
            <p className="max-w-[54ch] text-surface-muted min-[861px]:border-l min-[861px]:border-surface-line min-[861px]:pl-8">
              Names, dates, values, and outcomes are deliberately absent.
              Verified records are needed before any entry is presented as real
              company work.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="project-notice-title"
        className="mt-14 border-y border-surface-line bg-surface-tint py-14 md:mt-16 md:py-16"
      >
        <div className="container-shell grid gap-10 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] lg:gap-16">
          <div>
            <h2 id="project-notice-title" className="text-section text-surface-deep">
              Representative by design
            </h2>
            <p className="mt-4 max-w-[40ch] text-surface-muted-tint">
              Each card uses the same format: a scope type, a country, and the
              phrase “Details pending”.
            </p>
          </div>

          <div>
            <ol className="grid gap-px border border-surface-line bg-surface-line sm:grid-cols-3">
              {recordKeys.map((item, index) => (
                <li key={item.label} className="bg-surface-raised p-6">
                  <span className="font-mono text-meta tabular-nums text-surface-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-block">
                    {item.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-surface-muted">
                    {item.note}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <p className="max-w-[58ch] text-sm text-surface-muted-tint">
                Photography is licensed stand-in material; sources and creators
                are listed in the image credits file.
              </p>
              <ActionLink href={IMAGE_CREDITS_HREF} variant="text">
                Image credits
              </ActionLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
