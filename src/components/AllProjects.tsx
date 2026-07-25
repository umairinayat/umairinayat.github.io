"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "./ui/SocialIcons";
import {
  projects,
  categoryColors,
  categoryLabels,
  categoryOrder,
  type ProjectCategory,
} from "@/data/projects";
import { detailIds } from "@/data/projectDetails";

const filters: { key: ProjectCategory | "all"; label: string }[] = [
  { key: "all", label: "All" },
  ...categoryOrder.map((c) => ({ key: c, label: categoryLabels[c] })),
];

export function AllProjects() {
  const [active, setActive] = useState<ProjectCategory | "all">("all");

  const filtered =
    active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-10">
        {filters.map((f) => {
          const count =
            f.key === "all"
              ? projects.length
              : projects.filter((p) => p.category === f.key).length;
          return (
            <button
              key={f.key}
              onClick={() => setActive(f.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                active === f.key
                  ? "bg-violet-500 text-white"
                  : "border border-[var(--surface-border)] text-[var(--muted)] hover:border-violet-500/30"
              }`}
            >
              {f.label} ({count})
            </button>
          );
        })}
      </div>

      <ul className="divide-y divide-[var(--surface-border)] border-y border-[var(--surface-border)]">
        {filtered.map((project) => {
          const hasDetail = detailIds.has(project.id);
          return (
            <li key={project.id} className="py-6">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <h2 className="text-lg font-bold">
                  {hasDetail ? (
                    <Link
                      href={`/projects/${project.id}/`}
                      className="hover:text-violet-400 transition-colors"
                    >
                      {project.title}
                    </Link>
                  ) : (
                    project.title
                  )}
                </h2>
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

              <p className="text-sm text-[var(--muted)] leading-relaxed mb-3 max-w-3xl">
                {project.description}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                <span className="text-xs text-[var(--muted)]">
                  {project.tech.join(", ")}
                </span>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--muted)] hover:text-violet-400 transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  Code
                </a>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[var(--muted)] hover:text-violet-400 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Live
                  </a>
                )}
                {hasDetail && (
                  <Link
                    href={`/projects/${project.id}/`}
                    className="text-violet-400 hover:underline"
                  >
                    Write-up
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
