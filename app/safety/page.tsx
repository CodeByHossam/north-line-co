import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { FactList } from "@/components/FactList";
import { PageIntro } from "@/components/PageIntro";
import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";
import { StatementBand } from "@/components/StatementBand";
import { preStartChecks, siteControls, siteRecords } from "@/lib/content";

export const metadata: Metadata = {
  title: "Safety & Quality",
  description:
    "How Northline describes site controls, pre-start checks, and records without claiming unverified certifications or statistics.",
  alternates: { canonical: "/safety" },
  openGraph: {
    title: "Safety & Quality | Northline Build Co.",
    description: "Controls before progress, written at the point of work.",
    url: "/safety",
    images: ["/img/project-tower.jpg"],
  },
};

export default function SafetyPage() {
  return (
    <PageShell current="/safety">
      <PageIntro id="safety-page-title" title="Safety is how the site is run">
        <p>
          This page describes an approach, not a certification claim. It says
          what is written down and checked before work starts.
        </p>
        <p>
          No incident statistics, awards, or accreditations are published here.
          Verified records would be needed before any of those claims appear.
        </p>
      </PageIntro>

      <StatementBand
        id="safety-statement"
        title={
          <>
            <span className="block">Controls first</span>
            <span className="block">Records with the work</span>
            <span className="block">No invented proof</span>
          </>
        }
        description="A safe sequence is a planned sequence: access, temporary works, deliveries, and the point of work are agreed before the crew starts."
      />

      <section
        aria-labelledby="safety-controls-title"
        className="bg-tectonic-sand py-16 md:py-24"
      >
        <div className="container-shell">
          <SectionHeading
            id="safety-controls-title"
            title="Site controls"
            intro="Four controls that belong in the daily record."
            onTint
          />
          <FactList items={siteControls} />
        </div>
      </section>

      <section
        aria-labelledby="safety-checks-title"
        className="border-t border-tectonic-line bg-tectonic-sand-deep py-16 md:py-24"
      >
        <div className="container-shell">
          <SectionHeading
            id="safety-checks-title"
            title="Before work starts"
            intro="Checks are short enough to be done and specific enough to be useful."
            onTint
          />
          <FactList items={preStartChecks} />
        </div>
      </section>

      <section
        aria-labelledby="safety-records-title"
        className="border-t border-tectonic-line bg-tectonic-sand py-16 md:py-24"
      >
        <div className="container-shell">
          <SectionHeading
            id="safety-records-title"
            title="Records that stay with the building"
            intro="The handover file is built during the work, not after it."
            onTint
          />
          <FactList items={siteRecords} />
        </div>
      </section>

      <CtaBand
        id="safety-cta"
        title="Ask how a site will be sequenced"
        description="The process page shows where checks and decision gates sit in the programme."
        href="/process"
        actionLabel="Read the process"
      />
    </PageShell>
  );
}
