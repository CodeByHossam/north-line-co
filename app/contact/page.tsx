import type { Metadata } from "next";
import { ActionLink } from "@/components/ActionLink";
import { CapabilityGrid } from "@/components/CapabilityGrid";
import { CompanyDetails } from "@/components/CompanyDetails";
import { FactList } from "@/components/FactList";
import { PageIntro } from "@/components/PageIntro";
import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";
import { briefPreparationCards, companyDetails } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Owner-supplied company details for Northline Build Co., including address, registration, service area, website, and business hours.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | Northline Build Co.",
    description: "Supplied company details, with no invented contact methods.",
    url: "/contact",
    images: ["/img/project-frame.jpg"],
  },
};

const contactGaps = [
  {
    term: "Phone",
    description:
      "Pending owner provision of verified contact number.",
  },
  {
    term: "Email",
    description:
      "Pending owner provision of verified email address.",
  },
];

export default function ContactPage() {
  return (
    <PageShell current="/contact">
      <PageIntro id="contact-page-title" title="Contact and company details">
        <p>
          This page publishes the owner-supplied company details. For direct
          inquiries, please use the listed address or follow up through
          published contact channels.
        </p>
        <p>
          Registered address: {companyDetails.legalName}, {companyDetails.addressLines[0]}, {companyDetails.addressLines[1]}.
        </p>
      </PageIntro>

      <CompanyDetails id="contact-company-details" />

      <section
        aria-labelledby="contact-gaps-title"
        className="border-t border-tectonic-line bg-tectonic-sand-deep py-16 md:py-24"
      >
        <div className="container-shell grid gap-12 min-[861px]:grid-cols-[1fr_1fr] min-[861px]:items-start min-[861px]:gap-16">
          <div>
            <h2 id="contact-gaps-title" className="text-section text-tectonic-ink">
              Contact status
            </h2>
            <p className="mt-5 max-w-[48ch] text-lede leading-relaxed text-tectonic-muted">
              A real construction site needs a real way to make contact. Those
              values are deliberately absent rather than guessed.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ActionLink href="/faq">Read common questions</ActionLink>
              <ActionLink href="/services" variant="text">
                Review the scope
              </ActionLink>
            </div>
          </div>
          <FactList items={contactGaps} />
        </div>
      </section>

      <section
        aria-labelledby="contact-brief-title"
        className="bg-tectonic-sand py-16 md:py-24"
      >
        <div className="container-shell">
          <SectionHeading
            id="contact-brief-title"
            title="Before you write the brief"
            intro="These four facts make the first conversation useful."
            onTint
          />
          <CapabilityGrid items={briefPreparationCards} />
        </div>
      </section>
    </PageShell>
  );
}
