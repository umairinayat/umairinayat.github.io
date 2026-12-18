import type { Metadata } from "next";
import { AllProjects } from "@/components/AllProjects";
import SectionHeader from "@/components/SectionHeader";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: `All Projects | ${siteConfig.name}`,
  description: `Every project by ${siteConfig.name}: backend systems, LLM and GenAI tooling, computer vision, research, and coursework.`,
};

export default function ProjectsIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-36">
      <SectionHeader as="h1" index={String(projects.length)} label="PROJECTS" title="All Projects" />
      <p className="mb-10 mt-6 max-w-2xl leading-relaxed text-muted-foreground">
        Products, backend systems, open source libraries, applied machine learning, research, and
        coursework. The main ones have their own write-up. Everything else lives on{" "}
        <a
          href={siteConfig.social.github}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-foreground underline decoration-dotted underline-offset-2"
        >
          GitHub
        </a>
        .
      </p>
      <AllProjects />
    </div>
  );
}
