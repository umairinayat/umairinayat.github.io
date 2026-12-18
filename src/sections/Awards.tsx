import { Trophy } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import { awards, competitions } from "@/data/achievements";

export default function Awards() {
  return (
    <section id="awards" className="border-y-2 border-foreground bg-dots px-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader index="06" label="HONORS" title="Awards & Recognition" />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {competitions.map((award, i) => (
            <Reveal key={award.title} delay={i * 0.08}>
              <div className="flex h-full flex-col rounded-xl border-2 border-foreground bg-card p-6 shadow-brutal transition-all duration-300 hover:-translate-y-1 hover:shadow-brutal-lg md:p-8">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border-2 border-foreground bg-glow">
                    <Trophy className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border-2 border-foreground bg-band px-3 py-1 font-mono text-[11px] font-bold shadow-brutal-xs">
                    {award.position} · {award.year}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold leading-snug">{award.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{award.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <ul className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {awards.map((award) => (
            <li key={`${award.title}-${award.subtitle}`} className="rounded-xl bg-foreground p-5 text-background">
              <p className="font-bold">{award.title}</p>
              <p className="mt-1 font-mono text-xs text-background/70">{award.subtitle}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
