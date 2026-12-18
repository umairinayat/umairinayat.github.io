"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import Chip from "@/components/Chip";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { detailIds } from "@/data/projectDetails";
import { categoryLabels, categoryOrder, projects, type ProjectCategory } from "@/data/projects";

type Filter = ProjectCategory | "all";

const inCategory = (key: Filter) =>
  key === "all" ? projects : projects.filter((p) => p.category === key);

const filters: { key: Filter; label: string; count: number }[] = (
  ["all", ...categoryOrder] as Filter[]
).map((key) => ({
  key,
  label: key === "all" ? "All" : categoryLabels[key],
  count: inCategory(key).length,
}));

const linkClass = "inline-flex items-center gap-1.5 font-bold hover:underline";

export function AllProjects() {
  const [active, setActive] = useState<Filter>("all");

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setActive(f.key)}
            aria-pressed={active === f.key}
            className={`rounded-full border-2 border-foreground px-4 py-1.5 text-sm font-bold transition-all ${
              active === f.key
                ? "bg-foreground text-background"
                : "bg-card hover:-translate-y-0.5 hover:shadow-brutal-xs"
            }`}
          >
            {f.label} ({f.count})
          </button>
        ))}
      </div>

      <ul className="grid gap-6 md:grid-cols-2">
        {inCategory(active).map((project) => (
          <li
            key={project.id}
            className="flex flex-col rounded-xl border-2 border-foreground bg-card p-6 shadow-brutal"
          >
            <div className="flex flex-wrap gap-2 font-mono text-[11px] font-bold">
              <span className="rounded-full border-2 border-foreground bg-band px-3 py-1">
                {categoryLabels[project.category]}
              </span>
              {project.highlight && (
                <span className="rounded-full border-2 border-foreground bg-glow px-3 py-1">
                  {project.highlight}
                </span>
              )}
            </div>
            <h2 className="mt-4 text-xl font-bold">{project.title}</h2>
            <p className="mb-5 mt-2 text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>
            <ul className="mt-auto flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-5 text-sm">
              {detailIds.has(project.id) && (
                <Link
                  href={`/projects/${project.id}/`}
                  className={linkClass}
                  aria-label={`${project.title} write-up`}
                >
                  Write-up →
                </Link>
              )}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
                aria-label={`${project.title} source code`}
              >
                <GithubIcon className="h-3.5 w-3.5" />
                Code
              </a>
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                  aria-label={`${project.title} live site`}
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  Live
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
