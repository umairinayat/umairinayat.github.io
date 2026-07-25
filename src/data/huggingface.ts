export type HFKind = "model" | "dataset" | "space";

export interface HFArtifact {
  id: string;
  name: string;
  kind: HFKind;
  task?: string;
  description: string;
  url: string;
}

export const hfProfile = "https://huggingface.co/umairinayat";

export const hfArtifacts: HFArtifact[] = [
  {
    id: "humanizer-llama3.2-3b-qlora",
    name: "humanizer-llama3.2-3b-qlora",
    kind: "model",
    task: "text-generation",
    description:
      "Llama 3.2 3B fine-tuned with QLoRA to rewrite machine-sounding text into natural human prose.",
    url: "https://huggingface.co/umairinayat/humanizer-llama3.2-3b-qlora",
  },
  {
    id: "sft-full-checkpoint-78750-infer",
    name: "sft-full-checkpoint-78750-infer",
    kind: "model",
    task: "text-generation",
    description:
      "Inference-ready SFT checkpoint from the MASH humanizing pipeline, trained over 78k steps.",
    url: "https://huggingface.co/umairinayat/sft-full-checkpoint-78750-infer",
  },
  {
    id: "llm_detector",
    name: "llm_detector",
    kind: "model",
    task: "text-classification",
    description:
      "Classifier that separates human-written text from LLM output, backing the AI-Detection pipeline.",
    url: "https://huggingface.co/umairinayat/llm_detector",
  },
  {
    id: "medical-models",
    name: "medical-models",
    kind: "model",
    task: "image-classification",
    description:
      "Medical imaging classifiers trained for the Radisist radiology diagnostics pipeline.",
    url: "https://huggingface.co/umairinayat/medical-models",
  },
  {
    id: "roman_urdu_sentiment",
    name: "roman_urdu_sentiment",
    kind: "model",
    task: "text-classification",
    description:
      "Sentiment model for Roman Urdu, built for low-resource conversational NLP in Pakistani products.",
    url: "https://huggingface.co/umairinayat/roman_urdu_sentiment",
  },
  {
    id: "llama2_Mental_Illness",
    name: "llama2_Mental_Illness",
    kind: "model",
    task: "text-generation",
    description:
      "LLaMA 2 fine-tuned on therapist-client dialogue and quantized for the EmotiEase mobile chatbot.",
    url: "https://huggingface.co/umairinayat/llama2_Mental_Illness",
  },
  {
    id: "sft-full-all-checkpoints",
    name: "sft-full-all-checkpoints",
    kind: "model",
    description:
      "Full checkpoint archive from the MASH SFT + DPO training runs, kept for ablation and reproducibility.",
    url: "https://huggingface.co/umairinayat/sft-full-all-checkpoints",
  },
  {
    id: "emotiease-space",
    name: "emotiease",
    kind: "space",
    task: "docker",
    description:
      "Hosted demo of the EmotiEase mental health assistant, served as a Docker Space.",
    url: "https://huggingface.co/spaces/umairinayat/emotiease",
  },
  {
    id: "fyp-dataset",
    name: "fyp-dataset",
    kind: "dataset",
    description:
      "Curated radiology dataset assembled for Radisist, the final year project that placed top 10 of 160.",
    url: "https://huggingface.co/datasets/umairinayat/fyp-dataset",
  },
  {
    id: "shifaa_experiments",
    name: "shifaa_experiments",
    kind: "dataset",
    description: "Experiment tracking artifacts and evaluation runs from the Shifaa healthcare models.",
    url: "https://huggingface.co/datasets/umairinayat/shifaa_experiments",
  },
  {
    id: "sanad_experiments",
    name: "sanad_experiments",
    kind: "dataset",
    description: "Evaluation sweeps and ablation results from the Sanad clinical experiments.",
    url: "https://huggingface.co/datasets/umairinayat/sanad_experiments",
  },
];
