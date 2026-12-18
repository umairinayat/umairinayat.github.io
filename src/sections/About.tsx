import { Brain, Code, MapPin } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/data/siteConfig";

const BUILD_ITEMS = [
  "Multi-agent orchestration with LangGraph, n8n, and Claude / OpenAI APIs",
  "Lead-qualification agents wired into CRMs and Slack",
  "RAG pipelines with hybrid retrieval and re-ranking",
  "Computer vision for documents and medical imaging",
  "Backends in FastAPI, Django, Node.js, and Rails",
];

function Mark({ children }: { children: React.ReactNode }) {
  return <span className="rounded-sm bg-primary/30 px-1 py-0.5 font-black">{children}</span>;
}

function MetaChip({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <li className="inline-flex cursor-default items-center gap-2 rounded-md border-2 border-foreground bg-card px-3 py-1.5 text-sm font-bold shadow-brutal-sm">
      {icon}
      {children}
    </li>
  );
}

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden px-4 py-20 md:py-28">
      <div className="pointer-events-none absolute left-0 top-1/4 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute right-0 top-1/4 h-64 w-64 rounded-full bg-primary/20 blur-3xl" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionHeader index="01" label="WHO I AM" title="About" />

        <div className="mt-8 flex flex-col gap-6">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Summary */}
            <Reveal className="group flex flex-col justify-between rounded-xl border-2 border-foreground bg-card p-6 shadow-brutal transition-all duration-300 hover:-translate-y-1 hover:shadow-brutal-lg md:p-8 lg:col-span-7">
              <div>
                <p className="relative z-10 text-[17px] leading-relaxed text-foreground">
                  I&apos;m an <Mark>{siteConfig.title}</Mark> at{" "}
                  <a
                    href={siteConfig.employer.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold underline decoration-dotted underline-offset-2"
                  >
                    {siteConfig.employer.name}
                  </a>
                  , a Dubai-based AI automation agency, where I build <Mark>multi-agent systems</Mark> and
                  LLM-powered automation for real businesses: lead-qualification agents with CRM
                  integration, n8n and LangGraph orchestration, <Mark>RAG pipelines</Mark>, and computer
                  vision for document and image tasks. Before that I was an AI Full Stack Engineer at
                  A&apos;sTechware, shipping production AI features across Node.js, Rails, and React.
                </p>
                <p className="mt-6 text-[15px] font-medium text-muted-foreground">
                  I graduated from the University of Management and Technology with a BS in Computer
                  Science and a 3.82 CGPA. My final year project, Radisist, an AI radiology diagnostics
                  platform, placed in the top 10 of 160 projects. I also spent over two years as a
                  teaching assistant.
                </p>
                <p className="mt-3 text-[15px] font-medium text-muted-foreground">
                  Outside work I ship open source, including DeepContext, a memory library for AI
                  agents, and publish models on{" "}
                  <a
                    href={siteConfig.social.huggingface}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-foreground underline decoration-dotted underline-offset-2"
                  >
                    Hugging Face
                  </a>
                  .
                </p>
              </div>

              <ul className="mt-8 flex flex-wrap gap-3">
                <MetaChip icon={<MapPin className="h-4 w-4" aria-hidden="true" />}>{siteConfig.location}</MetaChip>
                <MetaChip icon={<Code className="h-4 w-4" aria-hidden="true" />}>{siteConfig.title}</MetaChip>
              </ul>
            </Reveal>

            {/* What I build */}
            <Reveal
              delay={0.1}
              className="group rounded-xl border-2 border-foreground bg-primary p-6 shadow-brutal transition-all duration-300 hover:-translate-y-1 hover:shadow-brutal-lg md:p-8 lg:col-span-5"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-md border-2 border-foreground bg-card transition-transform duration-300 group-hover:rotate-12">
                  <Brain className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-bold text-primary-foreground">What I build</h3>
              </div>
              <ul className="mt-6 space-y-4 text-[15px] font-bold text-primary-foreground">
                {BUILD_ITEMS.map((item) => (
                  <li key={item} className="group/item flex gap-2 transition-transform hover:translate-x-1">
                    <span className="font-black">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.07} y={20}>
                <div
                  className={`group flex h-full flex-col justify-center rounded-xl border-2 border-foreground p-6 shadow-brutal transition-all duration-300 hover:-translate-x-1 hover:-translate-y-2 ${
                    i % 2 === 0 ? "bg-primary text-primary-foreground" : "bg-foreground text-background"
                  }`}
                >
                  <p className="mb-3 text-[38px] font-black leading-none tracking-tight transition-transform duration-300 group-hover:scale-105 group-hover:origin-left">
                    {stat.value}
                  </p>
                  <p className="mb-4 text-[15px] font-bold leading-tight transition-colors group-hover:text-secondary">
                    {stat.label}
                  </p>
                  <p className="mt-auto font-mono text-[10px] font-bold uppercase tracking-widest opacity-70">
                    {stat.sub}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
