import type { Metadata } from "next";
import { ActionLink } from "@/components/ActionLink";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { PageIntro } from "@/components/PageIntro";
import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";

const nextSteps = [
  { href: "/services", label: "Read the scope" },
  { href: "/process", label: "Read the process" },
  { href: "/safety", label: "Read site controls" },
  { href: "/contact", label: "Check company details" },
] as const;

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers about Northline's scope, service area, project records, change control, handover, photography, and contact status.",
  alternates: { canonical: "/faq" },
  openGraph: {
    title: "FAQ | Northline Build Co.",
    description: "Questions answered before the first conversation.",
    url: "/faq",
    images: ["/img/project-enclose.jpg"],
  },
};

export default function FaqPage() {
  return (
    <PageShell current="/faq">
      <PageIntro id="faq-page-title" title="Questions before the first brief">
        <p>
          These answers cover the practical things a client asks early: scope,
          area, records, changes, handover, and what this demonstration site can
          honestly claim.
        </p>
        <p>
          The answers stay short on purpose. Longer detail lives on the scope,
          process, and company pages.
        </p>
      </PageIntro>

      <section
        aria-labelledby="faq-list-title"
        className="border-t border-tectonic-highest bg-tectonic-night py-16 md:py-24"
      >
        <div className="container-shell">
          <SectionHeading
            id="faq-list-title"
            title="Common questions"
            intro="Open the ones that matter to your project."
          />
          <FaqList />
        </div>
      </section>

      <section
        aria-labelledby="faq-next-title"
        className="bg-tectonic-sand py-16 md:py-24"
      >
        <div className="container-shell">
          <SectionHeading
            id="faq-next-title"
            title="Where to go next"
            intro="Four short routes, each with one job."
            onTint
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {nextSteps.map((item) => (
              <li key={item.href}>
                <ActionLink href={item.href} variant="secondary" className="w-full">
                  {item.label}
                </ActionLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        id="faq-cta"
        title="Still have a site question?"
        description="The published contact details are honest about what is supplied and what is still missing."
        href="/contact"
        actionLabel="Check contact details"
      />
    </PageShell>
  );
}
