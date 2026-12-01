import type { Metadata } from "next";
import { ActionLink } from "@/components/ActionLink";
import { CapabilityGrid } from "@/components/CapabilityGrid";
import { CtaBand } from "@/components/CtaBand";
import { FactList } from "@/components/FactList";
import { PageIntro } from "@/components/PageIntro";
import { PageShell } from "@/components/PageShell";
import { ProcessList } from "@/components/ProcessList";
import { SectionHeading } from "@/components/SectionHeading";
import { StatementBand } from "@/components/StatementBand";
import { decisionGates, processSteps, stageOutputs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Process",
  description:
    "Look, plan, build, and hand over: the four delivery stages Northline uses to keep scope, decisions, and records visible.",
  alternates: { canonical: "/process" },
  openGraph: {
    title: "Process | Northline Build Co.",
    description: "Four stages, with nothing held back.",
    url: "/process",
    images: ["/img/hero-site.jpg"],
  },
};

export default function ProcessPage() {
  return (
    <PageShell current="/process">
      <PageIntro
        id="process-page-title"
        title="A build runs in four stages"
        imageSrc="/img/hero-site.jpg"
        imageAlt="Steel framing and scaffolding on an active construction site"
      >
        <p>
          The stage names are plain on purpose. Look, Plan, Build, and Hand over
          describe what has to be true before the next package starts.
        </p>
        <p>
          Each stage produces one short record. The record stays with the
          project so decisions, changes, and checks do not get lost between
          meetings.
        </p>
      </PageIntro>

      <section
        aria-labelledby="process-stages-title"
        className="bg-tectonic-sand py-16 md:py-24"
      >
        <div className="container-shell">
          <SectionHeading
            id="process-stages-title"
            title="The four stages"
            intro="Nothing starts on a handshake alone."
            onTint
          />
          <ProcessList items={processSteps} />
          <div className="mt-8 flex flex-wrap gap-3">
            <ActionLink href="/services">Read the scope</ActionLink>
            <ActionLink href="/safety" variant="text">
              See site controls
            </ActionLink>
          </div>
        </div>
      </section>

      <StatementBand
        id="process-statement"
        title={
          <>
            <span className="block">One record</span>
            <span className="block">One decision trail</span>
            <span className="block">No theatre</span>
          </>
        }
        description="A weekly note says what finished, what moved, what is blocked, what happens next, and who decides."
      />

      <section
        aria-labelledby="process-outputs-title"
        className="bg-tectonic-sand py-16 md:py-24"
      >
        <div className="container-shell">
          <SectionHeading
            id="process-outputs-title"
            title="What each stage produces"
            intro="Outputs are documents the client can actually use."
            onTint
          />
          <FactList items={stageOutputs} />
        </div>
      </section>

      <section
        aria-labelledby="process-gates-title"
        className="py-16 md:py-24"
      >
        <div className="container-shell">
          <SectionHeading
            id="process-gates-title"
            title="Decision gates"
            intro="Four points where the next step needs a clear yes."
            onTint
          />
          <CapabilityGrid items={decisionGates} />
        </div>
      </section>

      <CtaBand
        id="process-cta"
        title="Bring the constraint first"
        description="Tell us what makes the site difficult. We will explain what can be planned around it before any scope is agreed."
        href="/contact"
        actionLabel="Start a conversation"
      />
    </PageShell>
  );
}
