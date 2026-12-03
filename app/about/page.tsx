import type { Metadata } from "next";
import { ActionLink } from "@/components/ActionLink";
import { CompanyDetails } from "@/components/CompanyDetails";
import { FactList } from "@/components/FactList";
import { PageIntro } from "@/components/PageIntro";
import { PageShell } from "@/components/PageShell";
import { PlainServiceList } from "@/components/PlainServiceList";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { SectionHeading } from "@/components/SectionHeading";
import { StatementBand } from "@/components/StatementBand";
import { capabilities, companyDetails } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "How Northline Build Co. approaches site work, decisions, documentation, and handover, with the owner-supplied company details published in full.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About | Northline Build Co.",
    description: "A worksite culture, not a showroom.",
    url: "/about",
    images: ["/img/about-worker.jpg"],
  },
};

const workingRules = [
  {
    term: "Look before quoting",
    description: "Walk the site and read the drawings before a number is put on the table.",
  },
  {
    term: "One decision trail",
    description: "Changes are written down with the reason and the person who approved them.",
  },
  {
    term: "Short, honest progress notes",
    description: "Finished, moving, blocked, next. No status colours that need a legend.",
  },
  {
    term: "Handover with context",
    description: "Documents are grouped the way the building is used, not the way the file was filled.",
  },
];

const prePublicationChecks = [
  "Replace representative project scopes with verified project records.",
  "Add verified phone and email contact methods.",
  "Replace stand-in photography with licensed company photography.",
  "Publish only after the owner confirms the domain and hosting arrangement.",
];

export default function AboutPage() {
  return (
    <PageShell current="/about">
      <PageIntro
        id="about-title"
        title="A worksite culture, not a showroom"
        imageSrc="/img/about-worker.jpg"
        imageAlt="Two ironworkers erecting a steel frame on a construction site"
      >
        <p>{companyDetails.description}</p>
        <p>
          This site presents Northline Build Co.'s approach to construction
          project delivery, including scope documentation, working methods,
          and contact requirements.
        </p>
      </PageIntro>

      <section aria-labelledby="about-story" className="py-16 md:py-24">
        <div className="container-shell grid items-center gap-12 min-[861px]:grid-cols-[1fr_1fr] min-[861px]:gap-16">
          <div>
            <h2 id="about-story" className="text-section text-tectonic-ink">
              Close to the work
            </h2>
            <p className="mt-6 max-w-[48ch] text-lede leading-relaxed text-tectonic-muted">
              Good construction is mostly ordinary decisions made at the right
              time. We keep those decisions near the site, with the people who
              frame, clad, wire, and finish the building.
            </p>
            <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-tectonic-muted">
              The office exists to clear the path: drawings, deliveries,
              inspections, and the short weekly note that tells everyone what
              actually moved.
            </p>
          </div>
          <div className="overflow-hidden border border-tectonic-line bg-tectonic-lowest p-1">
            <div className="relative border border-tectonic-highest">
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
              <ResponsiveImage
                src="/img/engineers-discuss.webp"
                alt="Construction workers discussing building plans"
                className="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      <StatementBand
        id="about-principles"
        title="Four rules we keep"
        description="None of these need a poster on site. They need to show up in the programme, the meeting notes, and the final walkthrough."
      />

      <section aria-labelledby="about-rules" className="py-16 md:py-24">
        <div className="container-shell">
          <SectionHeading
            id="about-rules"
            title="How we work"
            intro="Plain commitments with visible evidence."
            onTint
          />
          <FactList items={workingRules} />
        </div>
      </section>

      <section
        aria-labelledby="about-capabilities"
        className="border-y border-tectonic-line bg-tectonic-sand-deep py-16 md:py-24"
      >
        <div className="container-shell">
          <SectionHeading
            id="about-capabilities"
            title="Capabilities"
            intro="Scope areas used across the representative projects on this site."
            onTint
          />
          <PlainServiceList items={capabilities} />
        </div>
      </section>

      <CompanyDetails id="about-company-details" />

      <section
        id="contact"
        aria-labelledby="about-contact"
        className="border-t border-tectonic-line bg-tectonic-sand-deep py-16 md:py-24"
      >
        <div className="container-shell grid gap-12 min-[861px]:grid-cols-[1fr_1fr] min-[861px]:items-start min-[861px]:gap-16">
          <div>
            <h2 id="about-contact" className="text-section text-tectonic-ink">
              Contact
            </h2>
            <p className="mt-5 max-w-[48ch] text-lede leading-relaxed text-tectonic-muted">
              The dedicated Contact page publishes the supplied company details
              without inventing a phone number or email address. It also lists
              what is still needed before publication.
            </p>
            <ActionLink href="/contact" variant="primary" className="mt-7">
              Check contact details
            </ActionLink>
          </div>
          <div className="border border-tectonic-line bg-tectonic-sand-deep p-7 md:p-8">
            <h3 className="text-item text-tectonic-ink">Before this goes live</h3>
            <ol className="mt-5 divide-y divide-tectonic-line border-t border-tectonic-line">
              {prePublicationChecks.map((check, index) => (
                <li
                  key={check}
                  className="flex items-baseline gap-4 py-4 text-base leading-relaxed text-tectonic-muted"
                >
                  <span className="shrink-0 font-mono text-meta tabular-nums text-tectonic-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{check}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
