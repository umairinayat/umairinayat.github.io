"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "./ui/SocialIcons";
import { SectionHeading } from "./ui/SectionHeading";
import { ScrollReveal } from "./ui/ScrollReveal";
import { projects, categoryColors, categoryLabels } from "@/data/projects";
import { detailIds } from "@/data/projectDetails";

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const otherCount = projects.length - featured.length;

  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          label="Portfolio"
          title="Main Projects"
          subtitle="The work I would want to be judged on. Each one has its own write-up."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {featured.map((project, i) => {
            const hasDetail = detailIds.has(project.id);
            return (
              <ScrollReveal key={project.id} delay={Math.min(i, 3) * 0.05}>
                <motion.div className="group relative h-full flex flex-col bg-gradient-to-br from-violet-500/5 to-blue-500/5 border border-violet-500/15 hover:border-violet-500/40 rounded-2xl p-6 transition-all">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-xs px-2.5 py-1 rounded-md ${categoryColors[project.category]}`}
                      >
                        {categoryLabels[project.category]}
                      </span>
                      {project.highlight && (
                        <span className="text-xs px-2.5 py-1 rounded-md border border-amber-500/30 bg-amber-500/10 text-amber-400">
                          {project.highlight}
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2 relative z-10">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} on GitHub`}
                        className="text-[var(--muted)] hover:text-violet-400 transition-colors"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live site`}
                          className="text-[var(--muted)] hover:text-violet-400 transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 text-xs rounded-md bg-violet-500/10 text-violet-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {hasDetail && (
                    <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-violet-400">
                      Read the full write-up
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  )}

                  {hasDetail && (
                    <Link
                      href={`/projects/${project.id}/`}
                      className="absolute inset-0 rounded-2xl"
                      aria-label={`Read about ${project.title}`}
                    />
                  )}
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal>
          <div className="flex justify-center mt-12">
            <Link
              href="/projects/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium border border-[var(--surface-border)] hover:border-violet-500/40 hover:text-violet-400 transition-all"
            >
              Show more, all {projects.length} projects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <p className="text-center text-xs text-[var(--muted)] mt-3">
            Plus {otherCount} more repositories across backend, ML, research, and coursework.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
