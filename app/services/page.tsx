import type { Metadata } from "next";
import { ActionLink } from "@/components/ActionLink";
import { CapabilityGrid } from "@/components/CapabilityGrid";
import { CtaBand } from "@/components/CtaBand";
import { FactList } from "@/components/FactList";
import { NumberedServiceList } from "@/components/NumberedServiceList";
import { PageIntro } from "@/components/PageIntro";
import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";
import {
  capabilities,
  companyDetails,
  scopeDefinition,
  serviceOfferings,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Site preparation, structure and envelope, interior build-out, and inspection support for civic, workplace, and waterfront structures.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services | Northline Build Co.",
    description: "The scope is written down before work begins.",
    url: "/services",
    images: ["/img/project-modern.jpg"],
  },
};

const workingAreas = [
  {
    term: "Service area",
    description: companyDetails.serviceArea,
  },
  {
    term: "Project set shown",
    description: companyDetails.projectCoverage,
  },
];

export default function ServicesPage() {
  return (
    <PageShell current="/services">
      <PageIntro
        id="services-page-title"
        title="What we take on"
        imageSrc="/img/theodolite-survey.webp"
        imageAlt="Construction worker using a theodolite surveying instrument"
      >
        <p>{companyDetails.description}</p>
        <p>
          Scope is written down before work begins. Each package has an
          inclusion list, an exclusion list, access notes, and the decisions
          that release the next stage.
        </p>
      </PageIntro>

      <section
        id="services-scope"
        aria-labelledby="services-scope-title"
        className="bg-tectonic-sand py-16 md:py-24"
      >
        <div className="container-shell">
          <SectionHeading
            id="services-scope-title"
            title="Four connected streams"
            intro="These are the scope areas used throughout the representative project records."
            onTint
          />
          <CapabilityGrid items={capabilities} />
          <div className="mt-8 flex flex-wrap gap-3">
            <ActionLink href="/projects">See representative work</ActionLink>
            <ActionLink href="/process" variant="text">
              Read the process
            </ActionLink>
          </div>
        </div>
      </section>

      <section
        id="services-detail"
        aria-labelledby="services-detail-title"
        className="border-t border-tectonic-line bg-tectonic-sand-deep py-16 md:py-24"
      >
        <div className="container-shell">
          <SectionHeading
            id="services-detail-title"
            title="Work we take on"
            intro="Three stages need a steady hand. The same record format is used at every scale."
            onTint
          />
          <NumberedServiceList items={serviceOfferings} onTint />
        </div>
      </section>

      <section
        id="services-definition"
        aria-labelledby="services-definition-title"
        className="border-t border-tectonic-line bg-tectonic-sand py-16 md:py-24"
      >
        <div className="container-shell">
          <SectionHeading
            id="services-definition-title"
            title="What a scope document says"
            intro="A short document beats a long argument on site."
            onTint
          />
          <FactList items={scopeDefinition} />
        </div>
      </section>

      <section
        id="services-area"
        aria-labelledby="services-area-title"
        className="border-t border-tectonic-line bg-tectonic-sand-deep py-16 md:py-24"
      >
        <div className="container-shell grid gap-12 min-[861px]:grid-cols-[1fr_1fr] min-[861px]:gap-16 min-[1024px]:grid-cols-[0.75fr_1.25fr] min-[1024px]:items-start min-[1024px]:gap-20">
          <div>
            <h2 id="services-area-title" className="text-section text-tectonic-ink">
              Where the work is shown
            </h2>
            <p className="mt-5 max-w-[52ch] leading-relaxed text-tectonic-muted">
              The published project set is representative, not a verified client
              list. It is split across Malaysia and Taiwan to show the same
              scope record in two settings.
            </p>
          </div>
          <FactList items={workingAreas} />
        </div>
      </section>

      <CtaBand
        id="services-cta"
        title="Tell us what the building needs to do"
        description="Bring a drawing, a site constraint, or a rough brief. The first conversation is about what the space has to deliver."
        href="/contact"
        actionLabel="Start a conversation"
      />
    </PageShell>
  );
}
