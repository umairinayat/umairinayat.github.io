import type { Metadata } from "next";
import { PlainPageShell } from "@/components/PlainPageShell";
import { AllProjects } from "@/components/AllProjects";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "All Projects | Umair Inayat",
  description:
    "Every project by Umair Inayat: backend systems, LLM and GenAI tooling, computer vision, research, and coursework.",
};

export default function ProjectsIndexPage() {
  return (
    <PlainPageShell>
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4">All Projects</h1>
        <p className="text-[var(--muted)] leading-relaxed max-w-2xl mb-4">
          {projects.length} projects spanning products, backend systems, open source
          libraries, applied machine learning, research, and coursework. The main ones have
          their own write-up.
        </p>
        <p className="text-sm text-[var(--muted)] mb-10">
          Everything else lives on{" "}
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-violet-400 hover:underline"
          >
            GitHub
          </a>
          .
        </p>

        <AllProjects />
      </div>
    </PlainPageShell>
  );
}
