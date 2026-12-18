import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import Chip from "@/components/Chip";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { getProjectDetail, projectDetails } from "@/data/projectDetails";
import { categoryLabels, projects } from "@/data/projects";
import { siteConfig } from "@/data/siteConfig";

interface PageProps {
  params: { id: string };
}

export function generateStaticParams() {
  return projectDetails.map((d) => ({ id: d.id }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const project = projects.find((p) => p.id === params.id);
  const detail = getProjectDetail(params.id);
  if (!project || !detail) return { title: `Project | ${siteConfig.name}` };
  return { title: `${project.title} | ${siteConfig.name}`, description: detail.tagline };
}

const linkClass =
  "press-effect inline-flex items-center gap-2 rounded-lg border-2 border-foreground px-4 py-2 text-sm font-bold shadow-brutal-sm";

export default function ProjectDetailPage({ params }: PageProps) {
  const project = projects.find((p) => p.id === params.id);
  const detail = getProjectDetail(params.id);
  if (!project || !detail) notFound();

  return (
    <article className="mx-auto max-w-4xl px-4 pb-24 pt-32">
      <Link
        href="/projects/"
        className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        All projects
      </Link>

      <header className="mt-6 rounded-xl border-2 border-foreground bg-band p-6 shadow-brutal md:p-10">
        <ul className="flex flex-wrap gap-2">
          <Chip>{categoryLabels[project.category]}</Chip>
          {project.highlight && <Chip>{project.highlight}</Chip>}
        </ul>
        <h1 className="mt-5 text-4xl font-black tracking-tighter sm:text-5xl">{project.title}</h1>
        <p className="mt-4 text-lg font-medium leading-relaxed">{detail.tagline}</p>
        {detail.role && <p className="mt-4 text-sm font-medium text-foreground/80">{detail.role}</p>}
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`${linkClass} bg-card`}
          >
            <GithubIcon className="h-4 w-4" />
            Source code
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkClass} bg-secondary text-secondary-foreground`}
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Live site
            </a>
          )}
        </div>
      </header>

      <div className="mt-12 space-y-5 leading-relaxed text-muted-foreground">
        {detail.overview.map((para) => (
          <p key={para}>{para}</p>
        ))}
      </div>

      {detail.metrics && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Results</h2>
          <dl className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3">
            {detail.metrics.map((m) => (
              <div
                key={m.label}
                className="flex flex-col-reverse justify-end rounded-xl border-2 border-foreground bg-card p-4 shadow-brutal-sm"
              >
                <dt className="mt-1 font-mono text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                  {m.label}
                </dt>
                <dd className="text-2xl font-black">{m.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {detail.sections.map((section) => (
        <section key={section.heading} className="mt-12">
          <h2 className="text-2xl font-bold">{section.heading}</h2>
          {section.body && (
            <p className="mt-4 leading-relaxed text-muted-foreground">{section.body}</p>
          )}
          {section.bullets && (
            <ul className="mt-4 space-y-2 text-muted-foreground">
              {section.bullets.map((b) => (
                <li key={b} className="flex gap-3 leading-relaxed">
                  <span className="font-black text-secondary" aria-hidden="true">
                    →
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <section className="mt-12">
        <h2 className="text-2xl font-bold">Stack</h2>
        <dl className="mt-5 space-y-4">
          {detail.stack.map((group) => (
            <div key={group.group} className="sm:flex sm:gap-6">
              <dt className="mb-2 font-mono text-xs font-bold sm:mb-0 sm:w-40 sm:shrink-0 sm:pt-1.5">
                {group.group}
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Chip key={item}>{item}</Chip>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </article>
  );
}
