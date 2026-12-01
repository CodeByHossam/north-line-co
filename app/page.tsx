import type { Metadata } from "next";
import { ActionLink } from "@/components/ActionLink";
import { LocalTime } from "@/components/LocalTime";
import { PageShell } from "@/components/PageShell";
import { ProcessList } from "@/components/ProcessList";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { SelectedWork } from "@/components/SelectedWork";
import { capabilities, processSteps } from "@/lib/content";
import { cx } from "@/lib/cx";

export const metadata: Metadata = {
  title: "Construction for the people who use the space",
  description:
    "Northline Build Co. is a Melaka-based construction firm specialising in civic, workplace, and waterfront structures, with 12 representative entries across Malaysia and Taiwan.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Northline Build Co.",
    description: "Construction for civic, workplace, and waterfront spaces.",
    url: "/",
    images: ["/img/hero-crane-sunset.jpg"],
  },
};

const desktopHeroTitle =
  "min-[1440px]:text-[4rem] min-[1440px]:leading-[0.98] min-[1440px]:tracking-[-0.03em]";
const desktopSectionHeading =
  "min-[1440px]:text-[3.75rem] min-[1440px]:leading-[1.04] min-[1440px]:tracking-[-0.02em]";
const desktopLede = "min-[1440px]:text-lg";

export default function HomePage() {
  return (
    <PageShell current="/">
      <section
        aria-labelledby="home-title"
        className="border-b border-tectonic-highest bg-tectonic-night text-tectonic-on min-[861px]:min-h-[calc(100vh_-_7rem)]"
      >
        <div className="container-shell grid gap-8 py-12 min-[861px]:grid-cols-[1.15fr_0.85fr] min-[861px]:items-center min-[861px]:gap-12 lg:py-16 min-[1440px]:py-20">
          <div>
            <p className="inline-flex items-center gap-2 border border-tectonic-highest bg-tectonic-container px-3 py-2 font-mono text-meta text-tectonic-secondary">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 bg-tectonic-signal"
              />
              Northline Build Co. · Melaka · demonstration site
            </p>

            <h1
              id="home-title"
              className={cx(
                "mt-6 max-w-[14ch] text-tectonic-hero font-semibold",
                desktopHeroTitle,
              )}
            >
              Buildings that earn their place
            </h1>

            <p
              className={cx(
                "mt-5 max-w-[52ch] text-base leading-relaxed text-tectonic-warm",
                desktopLede,
              )}
            >
              Northline plans, builds, and hands over civic, workplace, and
              waterfront spaces. The work is measured in safe sites, clear
              decisions, and rooms that work on day one.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <ActionLink href="/projects" variant="light">
                See the work
              </ActionLink>
              <ActionLink href="/about" variant="outlineLight">
                Company details
              </ActionLink>
            </div>

            <dl className="mt-10 grid grid-cols-3 border-t border-tectonic-highest pt-5">
              <div>
                <dt className="font-mono text-meta text-tectonic-secondary">
                  Register
                </dt>
                <dd className="mt-2 font-mono text-sm tabular-nums text-tectonic-on">
                  12 entries
                </dd>
              </div>
              <div className="border-l border-tectonic-highest pl-4">
                <dt className="font-mono text-meta text-tectonic-secondary">
                  Malaysia
                </dt>
                <dd className="mt-2 font-mono text-sm tabular-nums text-tectonic-on">
                  06 scopes
                </dd>
              </div>
              <div className="border-l border-tectonic-highest pl-4">
                <dt className="font-mono text-meta text-tectonic-secondary">
                  Taiwan
                </dt>
                <dd className="mt-2 font-mono text-sm tabular-nums text-tectonic-on">
                  06 scopes
                </dd>
              </div>
            </dl>
          </div>

          <figure className="m-0 bg-tectonic-lowest p-1">
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-1 -top-1 z-20 h-2.5 w-2.5 border-l-2 border-t-2 border-tectonic-signal"
              />
              <span
                aria-hidden="true"
                className="absolute -right-1 -top-1 z-20 h-2.5 w-2.5 border-r-2 border-t-2 border-tectonic-signal"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-1 -left-1 z-20 h-2.5 w-2.5 border-b-2 border-l-2 border-tectonic-signal"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-1 -right-1 z-20 h-2.5 w-2.5 border-b-2 border-r-2 border-tectonic-signal"
              />
              <div className="relative">
                <ResponsiveImage
                  src="/img/mockup-hero.jpg"
                  alt="A tower crane silhouetted against a dramatic industrial sunset"
                  loading="eager"
                  className="aspect-[4/3] max-[860px]:aspect-[16/9]"
                />
                <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-2 font-mono text-meta uppercase text-tectonic-secondary">
                  <span className="bg-tectonic-lowest/90 px-1.5 py-0.5">
                    Crane study
                  </span>
                  <span className="bg-tectonic-lowest/90 px-1.5 py-0.5 font-semibold text-tectonic-secondary">
                    Active lift
                  </span>
                </div>
              </div>
              <div className="mt-1 flex items-center justify-between gap-2 border-t border-tectonic-highest bg-tectonic-low px-2 py-1.5 font-mono text-meta uppercase text-tectonic-secondary">
                <span className="flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-tectonic-signal"
                  />
                  Licensed stand-in
                </span>
                <span>
                  <LocalTime />
                </span>
              </div>
            </div>
          </figure>
        </div>
      </section>

      <section
        id="services"
        aria-labelledby="home-system-title"
        className="border-y-2 border-tectonic-highest bg-tectonic-sand-deep text-tectonic-ink"
      >
        <div className="container-shell py-16 md:py-24">
          <header className="mb-10 border-b-2 border-tectonic-ink pb-5">
            <div>
              <p className="font-mono text-meta text-tectonic-muted">
                Section 02 / scope register
              </p>
              <h2
                id="home-system-title"
                className={cx(
                  "mt-2 text-section text-tectonic-ink",
                  desktopSectionHeading,
                )}
              >
                A clearer rhythm across the site
              </h2>
              <p className="mt-4 max-w-[42ch] font-mono text-meta text-tectonic-muted">
                Representative scope register
              </p>
            </div>
          </header>

          <div className="grid gap-8 min-[861px]:grid-cols-[1fr_0.85fr] min-[861px]:items-start min-[861px]:gap-12">
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-4 border-b border-tectonic-line-strong pb-3">
                <h3 className="text-item font-semibold text-tectonic-ink">
                  What the work covers
                </h3>
                <span className="font-mono text-meta text-tectonic-muted">
                  Scope register
                </span>
              </div>

              <ol className="mt-4">
                {capabilities.map((item, index) => (
                  <li
                    key={item.title}
                    className="grid gap-2 border-b border-tectonic-line py-4 sm:grid-cols-[7.5rem_1fr] sm:gap-5"
                  >
                    <span className="font-mono text-sm font-semibold text-tectonic-ink">
                      {String(index + 1).padStart(2, "0")} / {item.title}
                    </span>
                    <div>
                      <p className="text-sm leading-relaxed text-tectonic-ink">
                        {item.description}
                      </p>
                      <p className="mt-2 font-mono text-meta text-tectonic-muted">
                        Representative scope · details pending
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <ActionLink href="/services" variant="text" className="mt-6">
                All services
              </ActionLink>
            </div>

            <figure className="m-0 border border-tectonic-line bg-tectonic-lowest p-1">
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-1 -top-1 z-20 h-2.5 w-2.5 border-l-2 border-t-2 border-tectonic-signal"
                />
                <span
                  aria-hidden="true"
                  className="absolute -right-1 -top-1 z-20 h-2.5 w-2.5 border-r-2 border-t-2 border-tectonic-signal"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 -left-1 z-20 h-2.5 w-2.5 border-b-2 border-l-2 border-tectonic-signal"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 -right-1 z-20 h-2.5 w-2.5 border-b-2 border-r-2 border-tectonic-signal"
                />
                <div className="relative">
                  <ResponsiveImage
                    src="/img/mockup-cranes.jpg"
                    alt="Cranes and earthworks across a waterfront site"
                    className="aspect-[4/3]"
                  />
                </div>
              </div>
            </figure>
          </div>
        </div>
      </section>

      <section
        id="work"
        aria-labelledby="selected-work-title"
        className="border-b border-tectonic-highest bg-tectonic-sand text-tectonic-ink"
      >
        <div className="container-shell py-16 md:py-24">
          <header className="mb-8 border-b-2 border-tectonic-ink pb-5">
            <div>
              <p className="font-mono text-meta text-tectonic-muted">
                Section 03 / representative work
              </p>
              <h2
                id="selected-work-title"
                className={cx(
                  "mt-2 text-section text-tectonic-ink",
                  desktopSectionHeading,
                )}
              >
                Selected work
              </h2>
              <p className="mt-4 max-w-[42ch] font-mono text-meta text-tectonic-muted">
                Register snapshot
              </p>
            </div>
          </header>

          <p className="max-w-[68ch] text-sm leading-relaxed text-tectonic-muted">
            Three representative scopes from the 12-entry Malaysia and Taiwan
            register. Scope and handover records shown for review.
          </p>

          <SelectedWork />
        </div>
      </section>

      <section
        id="process"
        aria-labelledby="home-statement"
        className="border-b border-tectonic-highest bg-tectonic-low text-tectonic-on"
      >
        <div className="container-shell py-16 md:py-24">
          <header className="border-b border-tectonic-highest pb-6">
            <div>
              <p className="font-mono text-meta text-tectonic-signal">
                Operational code
              </p>
              <h2
                id="home-statement"
                className={cx(
                  "mt-2 text-section leading-[1.02]",
                  desktopSectionHeading,
                )}
              >
                Clear scope. Visible progress. No theatre.
              </h2>
              <p className="mt-4 max-w-[40ch] font-mono text-meta text-tectonic-secondary">
                One short written record each week
              </p>
            </div>
          </header>

          <div className="mt-10">
            <ProcessList items={processSteps} variant="inline" />
          </div>

          <ActionLink
            href="/process"
            variant="outlineLight"
            className="mt-8 border-tectonic-highest"
          >
            Full process
          </ActionLink>
        </div>
      </section>

      <section
        aria-labelledby="home-about"
        className="bg-tectonic-sand text-tectonic-ink"
      >
        <div className="container-shell grid gap-12 py-16 md:py-24 min-[861px]:grid-cols-[0.85fr_1.15fr] min-[861px]:items-center min-[861px]:gap-16">
          <figure className="m-0 border border-tectonic-line bg-tectonic-line p-1">
            <ResponsiveImage
              src="/img/mockup-ironworkers.jpg"
              alt="Ironworkers securing a steel I-beam on an open construction framework"
              className="aspect-[4/3]"
            />
            <figcaption className="mt-1 px-2 py-2 font-mono text-meta text-tectonic-muted">
              Crew photograph · licensed stand-in
            </figcaption>
          </figure>

          <div>
            <p className="font-mono text-meta text-tectonic-muted">
              Worksite culture
            </p>
            <h2
              id="home-about"
              className={cx(
                "mt-2 text-section text-tectonic-ink",
                desktopSectionHeading,
              )}
            >
              A worksite culture, not a showroom
            </h2>
            <p
              className={cx(
                "mt-5 max-w-[52ch] leading-relaxed text-tectonic-ink",
                desktopLede,
              )}
            >
              Decisions stay close to the work. Language stays plain enough to
              use on a muddy site. Owner-supplied company details are published
              without inventing contact methods or client history.
            </p>

            <div
              id="home-cta"
              className="mt-8 border border-tectonic-highest bg-tectonic-night p-6 text-tectonic-on"
            >
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-mono text-meta text-tectonic-signal">
                    Company details
                  </p>
                  <p className="mt-2 text-item font-semibold">
                    Tell us what you are planning
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-tectonic-secondary">
                    Bring a drawing, a site constraint, or a rough brief.
                  </p>
                </div>
                <ActionLink href="/contact" variant="light" className="shrink-0">
                  Start a conversation
                </ActionLink>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-6">
              <ActionLink href="/about" variant="text">
                About Northline
              </ActionLink>
              <ActionLink href="/safety" variant="text">
                Site controls
              </ActionLink>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
