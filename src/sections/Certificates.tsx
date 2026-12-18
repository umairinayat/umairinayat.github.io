import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import { certifications } from "@/data/achievements";

export default function Certificates() {
  return (
    <section id="certificates" className="border-y-[6px] border-foreground bg-band px-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader index="05" label="CREDENTIALS" title="Certifications" />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <Reveal key={cert.title} delay={(i % 3) * 0.08}>
              <div className="flex h-full flex-col items-start rounded-xl border-2 border-foreground bg-card p-5 shadow-brutal transition-all duration-300 hover:-translate-y-1 hover:shadow-brutal-lg md:p-6">
                <span className="rounded-full border-2 border-foreground bg-band px-3 py-1 font-mono text-[11px] font-bold shadow-brutal-xs">
                  {cert.issuer}
                </span>
                <h3 className="mt-4 text-lg font-bold leading-snug">{cert.title}</h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
