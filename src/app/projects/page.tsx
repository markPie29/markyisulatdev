import type { Metadata } from "next";
import { PROJECT_CATEGORIES, PROJECTS } from "@/data/projects";
import { ProjectsTabsView } from "@/components/projects/ProjectsTabsView";
import { MaskHeading } from "@/components/motion/MaskHeading";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "09 shipped software platforms, local AI desktop builds, campus systems, and code-first UI explorations built for real workflows.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 py-8 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
      <header className="mb-10 border-b border-line pb-8">
        <Reveal immediate>
          <p className="text-mono-label mb-3 text-fg-subtle">
            02 / SELECTED WORK — 09 SOFTWARE BUILDS
          </p>
        </Reveal>
        <MaskHeading as="h1" immediate className="text-display text-fg">
          Projects &amp; Case Studies
        </MaskHeading>
        <Reveal immediate delay={0.1}>
          <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-fg-muted">
            Production ERPs, booking platforms, local AI tools, and code-first
            UI systems built for real workflows.
          </p>
        </Reveal>
      </header>

      <ProjectsTabsView categories={PROJECT_CATEGORIES} projects={PROJECTS} />
    </div>
  );
}
