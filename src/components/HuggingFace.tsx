"use client";

import { ExternalLink } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { ScrollReveal } from "./ui/ScrollReveal";
import { HuggingFaceIcon } from "./ui/SocialIcons";
import { hfArtifacts, hfProfile, type HFKind } from "@/data/huggingface";

const kindStyles: Record<HFKind, string> = {
  model: "text-violet-400 bg-violet-500/10",
  dataset: "text-cyan-400 bg-cyan-500/10",
  space: "text-amber-400 bg-amber-500/10",
};

const kindLabels: Record<HFKind, string> = {
  model: "Model",
  dataset: "Dataset",
  space: "Space",
};

export function HuggingFace() {
  return (
    <section id="huggingface" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          label="Hugging Face"
          title="Models, Datasets & Spaces"
          subtitle="Fine-tuned models, curated datasets, and hosted demos published on Hugging Face"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {hfArtifacts.map((artifact, i) => (
            <ScrollReveal key={artifact.id} delay={Math.min(i, 5) * 0.06}>
              <a
                href={artifact.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col border border-[var(--surface-border)] hover:border-violet-500/30 rounded-xl p-5 transition-colors bg-[var(--card-bg)]"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded ${kindStyles[artifact.kind]}`}
                  >
                    {kindLabels[artifact.kind]}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 text-[var(--muted)] group-hover:text-violet-400 transition-colors" />
                </div>
                <h3 className="font-mono text-sm font-bold break-all mb-2">
                  {artifact.name}
                </h3>
                <p className="text-xs text-[var(--muted)] leading-relaxed flex-1">
                  {artifact.description}
                </p>
                {artifact.task && (
                  <span className="mt-3 self-start px-2 py-0.5 text-[10px] rounded bg-[var(--surface)] text-[var(--muted)]">
                    {artifact.task}
                  </span>
                )}
              </a>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.2}>
          <div className="flex justify-center mt-10">
            <a
              href={hfProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold border border-violet-500/40 text-violet-400 rounded-xl hover:bg-violet-500/10 transition-colors"
            >
              <HuggingFaceIcon className="w-4 h-4" />
              View full Hugging Face profile
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
