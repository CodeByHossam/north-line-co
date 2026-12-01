import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { FactList } from "@/components/FactList";
import { PageShell } from "@/components/PageShell";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectsIntro } from "@/components/ProjectsIntro";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { SectionHeading } from "@/components/SectionHeading";
import { malaysiaProjects, taiwanProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Twelve representative construction entries across Malaysia and Taiwan, shown as scopes, constraints, and handover records rather than verified client histories.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects | Northline Build Co.",
    description: "Twelve representative entries across Malaysia and Taiwan.",
    url: "/projects",
    images: ["/img/project-cranes.jpg"],
  },
};

const recordFields = [
  {
    term: "Scope",
    description: "What is included, what is excluded, and who approves a change.",
  },
  {
    term: "Programme",
    description: "Work packages in order, with the decision points that hold them up.",
  },
  {
    term: "Progress",
    description: "A short weekly note: finished, moving, blocked, next.",
  },
  {
    term: "Handover",
    description: "Snagging list, system guides, warranties, and a walkthrough.",
  },
];

export default function ProjectsPage() {
  return (
    <PageShell current="/projects">
      <ProjectsIntro />

      <section
        id="projects-malaysia"
        aria-labelledby="projects-malaysia-title"
        className="bg-tectonic-sand py-16 md:py-24"
      >
        <div className="container-shell">
          <SectionHeading
            id="projects-malaysia-title"
            title="Malaysia"
            intro={`${malaysiaProjects.length} representative entries in the published set.`}
            onTint
          />
          <div className="grid auto-rows-fr gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {malaysiaProjects.map((project) => (
              <ProjectCard key={project.meta} {...project} />
            ))}
          </div>
        </div>
      </section>

      <section
        id="projects-taiwan"
        aria-labelledby="projects-taiwan-title"
        className="border-t border-tectonic-line bg-tectonic-sand-deep py-16 md:py-24"
      >
        <div className="container-shell">
          <SectionHeading
            id="projects-taiwan-title"
            title="Taiwan"
            intro={`${taiwanProjects.length} representative entries shown in the same record format.`}
            onTint
          />
          <div className="grid auto-rows-fr gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {taiwanProjects.map((project) => (
              <ProjectCard key={project.meta} {...project} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="photo-band-title">
        <div className="border-t border-tectonic-high bg-tectonic-lowest">
          <ResponsiveImage
            src="/img/project-cranes.jpg"
            alt="A wide view of construction cranes over an active site"
            className="aspect-[16/7] md:aspect-[3/1]"
          />
        </div>
        <div className="border-y border-tectonic-high bg-tectonic-low py-16 text-tectonic-on md:py-24">
          <div className="container-shell grid gap-10 min-[861px]:grid-cols-[1fr_1fr] min-[861px]:items-center min-[861px]:gap-16">
            <h2 id="photo-band-title" className="text-section leading-[1.02] text-tectonic-on">
              From first survey to final walkthrough
            </h2>
            <div className="min-[861px]:flex min-[861px]:h-full min-[861px]:items-center min-[861px]:border-l min-[861px]:border-tectonic-high min-[861px]:pl-10">
              <p className="max-w-[52ch] text-lede leading-relaxed text-tectonic-secondary">
                The record matters as much as the build. Drawings, decisions,
                changes, and checks stay together so the handover is not a
                guessing game.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="record-title" className="bg-tectonic-sand py-16 md:py-24">
        <div className="container-shell">
          <SectionHeading
            id="record-title"
            title="What every record includes"
            intro="No invented statistics. Just the fields a real project file needs."
            onTint
          />
          <FactList items={recordFields} />
        </div>
      </section>

      <CtaBand
        id="projects-cta"
        title="Have a site in mind?"
        description="Tell us the constraint first. We will tell you what can be built around it."
        href="/contact"
        actionLabel="Start a conversation"
      />
    </PageShell>
  );
}
