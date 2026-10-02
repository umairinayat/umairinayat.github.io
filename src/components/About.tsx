"use client";

import Image from "next/image";
import { ScrollReveal } from "./ui/ScrollReveal";
import { SectionHeading } from "./ui/SectionHeading";

const focusAreas = [
  "Agentic AI",
  "Backend Engineering",
  "LLMs & GenAI",
  "RAG Systems",
  "Agentic Workflows",
  "Computer Vision",
  "NLP",
  "Deep Learning",
];

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          label="About Me"
          title="Agentic AI, Backend & Vision in Production"
        />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <div className="space-y-5 text-[var(--muted)] leading-relaxed">
              <p>
                I&apos;m an <span className="text-violet-400 font-medium">Agentic AI Engineer</span> at{" "}
                <a
                  href="https://sparkai.ae/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-violet-400 font-medium hover:underline"
                >
                  Spark AI
                </a>, where I build autonomous
                multi-agent systems and LLM-powered automation for real businesses: lead-qualification
                agents with CRM integration, n8n and LangGraph orchestration, RAG pipelines, and computer
                vision for document- and image-based tasks. Previously I was an AI Full Stack Engineer at{" "}
                <span className="text-violet-400 font-medium">A&apos;sTechware</span>, shipping RAG
                pipelines, agent orchestration, and production AI features across Node.js and FastAPI
                with React on the front.
              </p>
              <p>
                I graduated from the University of Management and Technology with a BS in Computer Science
                and a <span className="text-blue-400 font-medium">3.82 CGPA</span>, earning four merit awards
                including the Dean&apos;s and Rector&apos;s Awards. My final year project,{" "}
                <span className="text-blue-400 font-medium">Radisist</span>, an AI radiology diagnostics
                platform, placed in the <span className="text-blue-400 font-medium">top 10 out of 160</span>{" "}
                projects. I also spent nearly two years as a Teaching Assistant for Deep Learning and
                Theory of Automata.
              </p>
              <p>
                Outside work I ship open source and publish models on Hugging Face, tools like{" "}
                <span className="text-blue-400 font-medium">DeepContext</span> (hierarchical memory for AI
                agents) and medical-imaging work like{" "}
                <span className="text-blue-400 font-medium">Radisist</span>, alongside computer vision and
                applied ML research. I led the AI/ML team at Google Developer Group on Campus UMT and
                served as a Beta Microsoft Student Ambassador, organizing tech summits across 15
                universities.
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {focusAreas.map((area) => (
                  <span
                    key={area}
                    className="px-3 py-1.5 text-sm rounded-lg border border-violet-500/20 bg-violet-500/10 text-violet-400"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2} direction="right">
            <div className="flex justify-center">
              <div className="relative w-72 h-72 md:w-80 md:h-80">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500 via-blue-500 to-cyan-500 blur-lg opacity-30" />
                <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-violet-500/30">
                  <Image
                    src="/images/profile.jpg"
                    alt="Umair Inayat"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
