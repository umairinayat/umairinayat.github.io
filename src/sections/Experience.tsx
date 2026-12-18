import Image from "next/image";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import { timelineItems, type TimelineItem as Entry } from "@/data/experience";

const milestones = timelineItems.filter((item) => item.type !== "leadership");
const leadership = timelineItems.filter((item) => item.type === "leadership");

function EntryCard({ entry }: { entry: Entry }) {
  return (
    <div className="h-full rounded-xl border-2 border-foreground bg-card p-6 shadow-brutal transition-all duration-300 hover:-translate-y-1 hover:shadow-brutal-lg">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="text-xl font-bold leading-tight">{entry.title}</h3>
        <span className="shrink-0 rounded-md border-2 border-foreground bg-band px-2.5 py-1 font-mono text-xs font-bold shadow-brutal-xs">
          {entry.period}
        </span>
      </div>

      <div className="mt-3 flex items-center gap-3 font-mono text-sm font-bold">
        {entry.logo && (
          <span className="shrink-0 rounded-md bg-[#0B0C2A] px-2 py-1">
            <Image src={entry.logo} alt="" width={80} height={20} className="h-5 w-auto" />
          </span>
        )}
        {entry.organizationUrl ? (
          <a href={entry.organizationUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
            {entry.organization}
          </a>
        ) : (
          entry.organization
        )}
      </div>

      <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{entry.description}</p>
    </div>
  );
}

function TimelineItem({ side, children }: { side: "left" | "right"; children: React.ReactNode }) {
  return (
    <li className="group relative pl-14 md:grid md:[&:not(:first-child)]:!-mt-16 md:grid-cols-2 md:gap-14 md:pl-0">
      <span
        className="absolute left-[32px] top-8 z-10 h-6 w-6 -translate-x-1/2 rounded-full border-4 border-foreground bg-band shadow-brutal-sm transition-transform group-hover:scale-125 md:left-1/2"
        aria-hidden="true"
      />
      <div className={side === "left" ? "md:col-start-1" : "md:col-start-2"}>{children}</div>
    </li>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="overflow-hidden bg-surface px-4 py-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader index="02" label="MILESTONES TIMELINE" title="Experience & Education" align="center" />

        <div className="relative mt-14">
          <div
            className="absolute bottom-0 left-[32px] top-0 w-0.5 -translate-x-1/2 bg-foreground md:left-1/2"
            aria-hidden="true"
          />

          <ol className="space-y-12">
            {milestones.map((entry, i) => (
              <TimelineItem key={`${entry.title}-${entry.period}`} side={i % 2 === 0 ? "left" : "right"}>
                <Reveal>
                  <EntryCard entry={entry} />
                </Reveal>
              </TimelineItem>
            ))}
          </ol>
        </div>

        <h3 className="mb-8 mt-20 text-3xl font-black tracking-tight">Leadership &amp; Programs</h3>
        <div className="grid gap-6 md:grid-cols-2">
          {leadership.map((entry, i) => (
            <Reveal key={entry.title} delay={(i % 2) * 0.08}>
              <EntryCard entry={entry} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
