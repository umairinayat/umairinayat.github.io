"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Atom,
  BrainCircuit,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileSearch,
  Lightbulb,
  ScanFace,
  ScanText,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import Chip from "@/components/Chip";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { cn } from "@/lib/utils";
import { getProjectDetail, type ProjectDetail } from "@/data/projectDetails";
import { categoryLabels, projects as allProjects, type Project } from "@/data/projects";

/**
 * Featured projects that have a write-up. On desktop the cards are laid out as
 * a fanned deck; on mobile they stack vertically.
 */
const projects = allProjects.flatMap((project) => {
  const detail = getProjectDetail(project.id);
  return project.featured && detail ? [{ project, detail }] : [];
});

const PROJECT_ICONS: Record<string, LucideIcon> = {
  radisist: ScanText,
  deepcontext: BrainCircuit,
  "sehat-guftagu": Stethoscope,
  "face-match-system": ScanFace,
  xdenseqnet: Atom,
  "document-intelligence": FileSearch,
};

/** Palette-driven tints for the cover panels. */
const PANEL_TONES = [
  "bg-band/50",
  "bg-glow/50",
  "bg-primary/25",
  "bg-secondary/25",
];

/** Signed fan slot for a card: circular distance from the active card. */
function fanSlot(index: number, active: number, count: number): number {
  const raw = ((index - active) % count + count) % count; // 0 … count-1
  return raw > count / 2 ? raw - count : raw;
}

/** The deck shrinks on short windows so title, deck, and controls always fit
 *  below the fixed navbar. */
const FAN_SCALE_MAX = 0.85;
const FAN_SCALE_MIN = 0.6;

/** Vertical rhythm (px) the fit-to-viewport landing math accounts for. */
const LAND_TOP = 96; // globals.css scroll-padding-top (6rem)
const TITLE_GAP = 24; // header → deck (mt-6)
const CTRL_GAP = 40; // deck → controls (mt-10)
const CTRL_H = 44; // control buttons (h-11)

/** Fan geometry per slot distance (px / deg / scale / z-index / opacity). */
function fanStyle(slot: number, scale: number) {
  const dir = Math.sign(slot);
  const dist = Math.abs(slot);
  if (dist === 0) return { x: 0, rotate: 0, scale, opacity: 1, zIndex: 40 };
  if (dist === 1)
    return { x: 170 * scale * dir, rotate: 9 * dir, scale: 0.95 * scale, opacity: 1, zIndex: 30 };
  // Only two cards show on each side; any further ones wait behind the deck.
  return {
    x: 300 * scale * dir,
    rotate: 17 * dir,
    scale: 0.9 * scale,
    opacity: dist === 2 ? 0.9 : 0,
    zIndex: dist === 2 ? 20 : 10,
  };
}

const pad2 = (n: number) => String(n).padStart(2, "0");

function ProjectCard({
  project,
  detail,
  index,
  isActive,
  isOpen,
  onToggle,
}: {
  project: Project;
  detail: ProjectDetail;
  index: number;
  /** Interactive/focusable card (fan active card, or any card in stack mode). */
  isActive: boolean;
  isOpen: boolean;
  onToggle: (open: boolean) => void;
}) {
  const Icon = PROJECT_ICONS[project.id] ?? Lightbulb;
  const approach = detail.sections.find((section) => section.bullets);
  const number = pad2(index + 1);
  const pillClass =
    index % 2 === 0
      ? "bg-band text-foreground"
      : "bg-foreground text-background";
  const panelTone = PANEL_TONES[index % PANEL_TONES.length];

  return (
    <article className="overflow-hidden rounded-xl border-2 border-foreground bg-background shadow-brutal-8">
      <div className="grid lg:grid-cols-[1.2fr_1fr]">
        {/* ---------- Left: the work item ---------- */}
        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <span
              className={`rounded-full border-2 border-foreground px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wide ${pillClass}`}
            >
              {project.highlight ?? categoryLabels[project.category]}
            </span>
            <span
              className="shrink-0 text-4xl font-black leading-none text-foreground/10 md:text-5xl"
              aria-hidden="true"
            >
              {number}
            </span>
          </div>

          <h3 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">
            {project.title}
          </h3>

          <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">
            {detail.tagline}
          </p>

          <div className="mt-6">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-secondary" aria-hidden="true" />
              <span className="font-mono text-xs font-bold uppercase tracking-widest">
                What it is
              </span>
            </div>
            <p className="mt-2 border-l-2 border-border pl-4 text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>
          </div>

          {approach && (
            <details
              className="group mt-5"
              open={isOpen}
              onToggle={(e) => onToggle(e.currentTarget.open)}
            >
              <summary
                tabIndex={isActive ? undefined : -1}
                className="flex cursor-pointer list-none items-center justify-between gap-3"
              >
                <span className="flex items-center gap-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-primary" aria-hidden="true" />
                  <span className="font-mono text-xs font-bold uppercase tracking-widest">
                    {approach.heading}
                  </span>
                </span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <ul className="mt-3 space-y-2 border-l-2 border-border pl-4 text-sm leading-relaxed text-muted-foreground">
                {approach.bullets?.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="font-black text-secondary" aria-hidden="true">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </details>
          )}

          {detail.metrics && (
            <div className="mt-6 border-t border-border pt-6">
              <ul className="flex flex-wrap gap-x-10 gap-y-4">
                {detail.metrics.slice(0, 4).map((metric) => (
                  <li key={metric.label}>
                    <span className="block text-2xl font-black leading-none md:text-3xl">
                      {metric.value}
                    </span>
                    <span className="mt-1 block font-mono text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                      {metric.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <Chip key={tech}>{tech}</Chip>
            ))}
          </ul>
        </div>

        {/* ---------- Right: typographic cover panel + action bar ---------- */}
        <div className="flex flex-col border-t-2 border-foreground lg:border-l-2 lg:border-t-0">
          <div
            className={`relative flex min-h-[240px] flex-1 flex-col justify-between overflow-hidden bg-dots p-6 ${panelTone}`}
          >
            {/* Oversized watermark behind the panel content. */}
            <span
              className="pointer-events-none absolute inset-0 flex select-none items-center justify-center text-[15rem] font-black leading-none text-foreground/10"
              aria-hidden="true"
            >
              {number}
            </span>
            <span
              className="pointer-events-none absolute -bottom-16 -left-12 h-44 w-44 rounded-full border-2 border-foreground/20"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute -bottom-6 right-8 h-20 w-20 rotate-45 border-2 border-foreground/20"
              aria-hidden="true"
            />

            <div className="relative flex items-start justify-between gap-3">
              <span className="flex h-14 w-14 items-center justify-center rounded-xl border-2 border-foreground bg-card shadow-brutal-sm">
                <Icon className="h-7 w-7" aria-hidden="true" />
              </span>
              <span className="mt-1 font-mono text-[11px] font-bold uppercase tracking-widest text-foreground/60">
                Project {number}
              </span>
            </div>

            <div className="relative">
              <p className="text-3xl font-black leading-[1.05] tracking-tighter md:text-4xl">
                {project.title.split(":")[0]}
              </p>
              <span
                className="mt-3 block h-1 w-20 bg-foreground"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 border-t-2 border-foreground font-mono text-[11px] font-bold uppercase tracking-widest">
            <Link
              href={`/projects/${project.id}/`}
              tabIndex={isActive ? undefined : -1}
              aria-label={`${project.title} write-up`}
              className="flex items-center justify-center gap-2 bg-band px-4 py-3.5 transition-colors hover:bg-foreground hover:text-background"
            >
              Write-up →
            </Link>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isActive ? undefined : -1}
              aria-label={`${project.title} source code`}
              className="flex items-center justify-center gap-2 border-l-2 border-foreground bg-card px-4 py-3.5 transition-colors hover:bg-foreground hover:text-background"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              Code
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const count = projects.length;

  const [active, setActive] = useState(0);
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const [deckHeight, setDeckHeight] = useState(0);
  const [fanScale, setFanScale] = useState(FAN_SCALE_MAX);
  const wrapRefs = useRef<Array<HTMLDivElement | null>>([]);

  // Track the lg breakpoint so mobile keeps the plain vertical stack.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // The deck is absolutely positioned: its height follows the tallest card
  // (ResizeObserver also catches expanded details).
  useEffect(() => {
    if (!isDesktop) return;
    const measure = () =>
      setDeckHeight(Math.max(0, ...wrapRefs.current.map((el) => el?.offsetHeight ?? 0)));
    measure();
    const ro = new ResizeObserver(measure);
    wrapRefs.current.forEach((el) => el && ro.observe(el));
    return () => ro.disconnect();
  }, [isDesktop]);

  // Shrink the deck until title, cards, and arrows share one viewport.
  useEffect(() => {
    if (!isDesktop || !deckHeight) return;
    let cancelled = false;
    const fit = () => {
      const titleH =
        document.getElementById("projects-title")?.getBoundingClientRect().height ?? 88;
      // −4px safety for sub-pixel rounding / late font metrics.
      const avail = window.innerHeight - LAND_TOP - titleH - TITLE_GAP - CTRL_GAP - CTRL_H - 4;
      const clamped = Math.min(FAN_SCALE_MAX, Math.max(FAN_SCALE_MIN, avail / deckHeight));
      // Floor in between so the view never overshoots the fold.
      const scale =
        clamped >= FAN_SCALE_MAX
          ? FAN_SCALE_MAX
          : clamped <= FAN_SCALE_MIN
            ? FAN_SCALE_MIN
            : Math.floor(clamped * 100) / 100;
      setFanScale(scale);
    };
    fit();
    window.addEventListener("resize", fit);
    document.fonts?.ready.then(() => {
      if (!cancelled) fit(); // web fonts can change the title height
    });
    return () => {
      cancelled = true;
      window.removeEventListener("resize", fit);
    };
  }, [isDesktop, deckHeight]);

  const goTo = (next: number) => {
    setActive((next + count) % count);
    setOpenIdx(null); // collapse any open expand before it becomes a side card
  };

  const toggle = (i: number, open: boolean) =>
    setOpenIdx((cur) => (open ? i : cur === i ? null : cur));

  const card = (item: (typeof projects)[number], i: number) => (
    <ProjectCard
      key={item.project.id}
      {...item}
      index={i}
      isActive={!isDesktop || i === active}
      isOpen={openIdx === i}
      onToggle={(open) => toggle(i, open)}
    />
  );

  return (
    <section id="projects" className="overflow-x-clip px-4 py-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* id = the Work nav link's scroll target: lands the title right under
            the navbar with the fitted deck + arrows below it. */}
        <div id="projects-title">
          <SectionHeader
            index="03"
            label="SELECTED WORK"
            title="Main Projects"
            subtitle="The work I would want to be judged on"
          />
        </div>

        {isDesktop ? (
          <div className="mt-6">
            {/* Fanned deck: all cards absolute, bottom-anchored, transforms per slot.
                Height reserves the *visual* deck (layout height × fanScale) so the
                controls sit right under the scaled-down cards. */}
            <div
              id="projects-deck"
              className="relative"
              style={{ height: deckHeight ? deckHeight * fanScale : undefined }}
            >
              {projects.map((item, i) => {
                const isActive = i === active;
                const style = fanStyle(fanSlot(i, active, count), fanScale);
                return (
                  <motion.div
                    key={item.project.id}
                    ref={(el) => {
                      wrapRefs.current[i] = el;
                    }}
                    className={cn(
                      "absolute bottom-0 left-0 right-0 mx-auto w-full max-w-6xl",
                      isActive ? "cursor-default" : "cursor-pointer",
                    )}
                    style={{ transformOrigin: "bottom center", zIndex: style.zIndex }}
                    initial={false}
                    animate={{
                      x: style.x,
                      rotate: style.rotate,
                      scale: style.scale,
                      opacity: style.opacity,
                    }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    aria-hidden={!isActive}
                    onClick={() => {
                      if (!isActive) goTo(i);
                    }}
                  >
                    <div className={cn(!isActive && "pointer-events-none")}>
                      <Reveal delay={i * 0.05}>{card(item, i)}</Reveal>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Deck controls */}
            <div className="mt-10 flex items-center justify-center gap-5">
              <button
                type="button"
                onClick={() => goTo(active - 1)}
                aria-label="Previous project"
                className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-foreground bg-card shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:shadow-brutal"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <span className="font-mono text-sm font-bold tracking-widest">
                {pad2(active + 1)} / {pad2(count)}
              </span>
              <button
                type="button"
                onClick={() => goTo(active + 1)}
                aria-label="Next project"
                className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-foreground bg-card shadow-brutal-sm transition-all hover:-translate-y-0.5 hover:shadow-brutal"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          /* Mobile: plain vertical stack. */
          <div className="mt-6 space-y-20">
            {projects.map((item, i) => (
              <Reveal key={item.project.id}>{card(item, i)}</Reveal>
            ))}
          </div>
        )}

        <div className="mt-12 text-center">
          <Link
            href="/projects/"
            className="press-effect inline-block rounded-xl border-2 border-foreground bg-foreground px-6 py-3 font-bold text-background shadow-brutal-md"
          >
            See all {allProjects.length} projects →
          </Link>
        </div>
      </div>
    </section>
  );
}
