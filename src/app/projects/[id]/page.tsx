import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { PlainPageShell } from "@/components/PlainPageShell";
import { projects, categoryLabels } from "@/data/projects";
import { projectDetails, getProjectDetail } from "@/data/projectDetails";

export async function generateStaticParams() {
  return projectDetails.map((d) => ({ id: d.id }));
}

export function generateMetadata({
  params,
}: {
  params: { id: string };
}): Metadata {
  const project = projects.find((p) => p.id === params.id);
  const detail = getProjectDetail(params.id);
  if (!project || !detail) return { title: "Project | Umair Inayat" };

  return {
    title: `${project.title} | Umair Inayat`,
    description: detail.tagline,
  };
}

export default function ProjectDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const project = projects.find((p) => p.id === params.id);
  const detail = getProjectDetail(params.id);
  if (!project || !detail) notFound();

  return (
    <PlainPageShell backHref="/projects/" backLabel="All projects">
      <article className="max-w-4xl mx-auto px-6 py-16">
        <p className="text-sm text-[var(--muted)] mb-3">
          {categoryLabels[project.category]}
          {project.highlight ? `, ${project.highlight}` : ""}
        </p>

        <h1 className="text-3xl sm:text-4xl font-bold mb-4">{project.title}</h1>

        <p className="text-lg text-[var(--muted)] leading-relaxed mb-6">
          {detail.tagline}
        </p>

        {detail.role && (
          <p className="text-sm text-[var(--muted)] border-l-2 border-violet-500/40 pl-4 mb-8">
            {detail.role}
          </p>
        )}

        <div className="flex flex-wrap gap-4 pb-10 mb-10 border-b border-[var(--surface-border)]">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--surface-border)] text-sm hover:border-violet-500/40 hover:text-violet-400 transition-all"
          >
            <GithubIcon className="w-4 h-4" />
            Source code
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--surface-border)] text-sm hover:border-violet-500/40 hover:text-violet-400 transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              Live site
            </a>
          )}
        </div>

        <div className="space-y-5 text-[var(--muted)] leading-relaxed mb-12">
          {detail.overview.map((para) => (
            <p key={para.slice(0, 40)}>{para}</p>
          ))}
        </div>

        {detail.metrics && detail.metrics.length > 0 && (
          <section className="mb-12">
            <h2 className="text-xl font-bold mb-4">Results</h2>
            <dl className="divide-y divide-[var(--surface-border)] border-y border-[var(--surface-border)]">
              {detail.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex flex-wrap items-baseline justify-between gap-3 py-3"
                >
                  <dt className="text-sm text-[var(--muted)]">{m.label}</dt>
                  <dd className="font-mono font-bold text-violet-400">{m.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {detail.sections.map((section) => (
          <section key={section.heading} className="mb-12">
            <h2 className="text-xl font-bold mb-4">{section.heading}</h2>
            {section.body && (
              <p className="text-[var(--muted)] leading-relaxed">{section.body}</p>
            )}
            {section.bullets && (
              <ul className="space-y-2 mt-3">
                {section.bullets.map((b) => (
                  <li
                    key={b}
                    className="text-[var(--muted)] leading-relaxed pl-5 relative"
                  >
                    <span className="absolute left-0 top-[0.6em] w-1.5 h-1.5 rounded-full bg-violet-500/60" />
                    {b}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section className="mb-12">
          <h2 className="text-xl font-bold mb-4">Stack</h2>
          <dl className="space-y-4">
            {detail.stack.map((group) => (
              <div key={group.group} className="sm:flex sm:gap-6">
                <dt className="text-sm text-[var(--muted)] sm:w-40 sm:shrink-0 mb-2 sm:mb-0">
                  {group.group}
                </dt>
                <dd className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 text-xs rounded-md bg-violet-500/10 text-violet-300"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="pt-8 border-t border-[var(--surface-border)] flex flex-wrap gap-6 text-sm">
          <Link href="/projects/" className="text-violet-400 hover:underline">
            All projects
          </Link>
          <Link href="/" className="text-violet-400 hover:underline">
            Back to home
          </Link>
        </div>
      </article>
    </PlainPageShell>
  );
}
