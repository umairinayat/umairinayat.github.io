export type ProjectCategory =
  | "research"
  | "product"
  | "opensource"
  | "backend"
  | "ml"
  | "academic";

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  category: ProjectCategory;
  github: string;
  live?: string;
  featured: boolean;
  /** Short ribbon shown on featured cards, e.g. a competition placement. */
  highlight?: string;
}

export const categoryColors: Record<ProjectCategory, string> = {
  research: "text-violet-400 bg-violet-500/10",
  product: "text-cyan-400 bg-cyan-500/10",
  opensource: "text-blue-400 bg-blue-500/10",
  backend: "text-emerald-400 bg-emerald-500/10",
  ml: "text-green-400 bg-green-500/10",
  academic: "text-amber-400 bg-amber-500/10",
};

export const categoryLabels: Record<ProjectCategory, string> = {
  research: "Research",
  product: "Product",
  opensource: "Open Source",
  backend: "Backend",
  ml: "ML / DL",
  academic: "Academic",
};

export const categoryOrder: ProjectCategory[] = [
  "product",
  "opensource",
  "backend",
  "ml",
  "research",
  "academic",
];

export const projects: Project[] = [
  {
    id: "radisist",
    title: "Radisist: Medical Imaging AI Platform",
    description:
      "Final year project. Trained a BiomedCLIP modality router on 14k images reaching 100% test accuracy, plus SMP UNet++ segmentation models hitting 95% accuracy and 88.5% Dice across 7 imaging modalities. Models published to Hugging Face behind a full-stack Django platform with REST endpoints and PostgreSQL-backed patient data pipelines.",
    tech: ["PyTorch", "BiomedCLIP", "UNet++", "Django", "PostgreSQL"],
    category: "product",
    github: "https://github.com/umairinayat/Radisist",
    live: "https://radisist.com",
    featured: true,
    highlight: "FYP, Top 10 of 160",
  },
  {
    id: "deepcontext",
    title: "DeepContext",
    description:
      "PyPI-published agentic memory library with hierarchical concept graphs, BFS traversal, and hybrid RRF retrieval, with 179 tests, fully async, and adopted by external developers. Ships a FastAPI service and React dashboard.",
    tech: ["Python", "FastAPI", "PostgreSQL", "React", "PyPI"],
    category: "opensource",
    github: "https://github.com/umairinayat/DeepContext",
    live: "https://umairinayat.github.io/DeepContext/",
    featured: true,
    highlight: "Z.ai for Startups",
  },
  {
    id: "specter-ai",
    title: "Specter AI",
    description:
      "Open-source, privacy-first AI screen & meeting copilot. Transparent always-on-top overlay invisible to screen share, with real-time OCR and audio transcription.",
    tech: ["TypeScript", "Electron", "OCR", "LLMs"],
    category: "product",
    github: "https://github.com/umairinayat/Specter-AI",
    live: "https://umairinayat.github.io/Specter-AI/",
    featured: true,
  },
  {
    id: "veriaudit",
    title: "VeriAudit",
    description:
      "AI-assisted smart contract security platform that detects vulnerabilities, validates exploitability with reproducible PoCs, and writes verifiable audit attestations on-chain bound to the exact audited code.",
    tech: ["Solidity", "LLMs", "Security", "Web3"],
    category: "product",
    github: "https://github.com/umairinayat/VeriAudit",
    featured: true,
  },
  {
    id: "agenttrace",
    title: "AgentTrace",
    description:
      "Open-source observability platform for multi-agent AI systems. See exactly what your agents are doing: every step, every decision, every cost.",
    tech: ["TypeScript", "React", "Node.js", "Observability"],
    category: "opensource",
    github: "https://github.com/umairinayat/AgentTrace",
    featured: true,
  },
  {
    id: "sehat-guftagu",
    title: "Sehat Guftagu",
    description:
      "LLM-powered bilingual (Urdu/English) clinical web app using LangGraph multi-agent orchestration across 5 modular AI services for patient triage, symptom analysis, and report generation. Structured output parsing and entity extraction with PostgreSQL storage behind a clean FastAPI backend.",
    tech: ["FastAPI", "LangGraph", "LLMs", "PostgreSQL", "Next.js"],
    category: "product",
    github: "https://github.com/umairinayat/Sehat_Guftagu",
    featured: true,
  },
  {
    id: "face-match-system",
    title: "Face Match System",
    description:
      "Production face recognition SDK combining RetinaFace detection, MagFace embeddings, and Qdrant vector search for fast identity matching at scale.",
    tech: ["Python", "RetinaFace", "MagFace", "Qdrant"],
    category: "ml",
    github: "https://github.com/umairinayat/Face-Match-System",
    featured: true,
  },
  {
    id: "xdenseqnet",
    title: "XDenseQNet",
    description:
      "Explainable quantum-enhanced DenseNet121 for monkeypox skin lesion classification, research combining quantum circuits with deep learning for medical image analysis.",
    tech: ["Python", "PyTorch", "Quantum ML", "DenseNet"],
    category: "research",
    github: "https://github.com/umairinayat/XDenseQNet",
    featured: true,
  },

  // Backend & full-stack
  {
    id: "legal-assistance",
    title: "Legal Assistance Platform",
    description:
      "Full-stack legal document ingestion and query platform with a FastAPI backend and a React (Vite) frontend.",
    tech: ["FastAPI", "Python", "React", "RAG"],
    category: "backend",
    github: "https://github.com/umairinayat/Legal-Assistance-Help",
    featured: false,
  },
  {
    id: "reelmatic",
    title: "Reelmatic",
    description:
      "Full-stack SaaS that generates complete YouTube Shorts from a URL or idea, producing a 9:16 MP4, SEO description, hashtags, and thumbnail.",
    tech: ["TypeScript", "Next.js", "FFmpeg", "LLMs"],
    category: "backend",
    github: "https://github.com/umairinayat/Reelmatic",
    featured: false,
  },
  {
    id: "research-paper-analyzer",
    title: "Research Paper Analyzer",
    description:
      "Django web app integrating ArXiv, Google Scholar, PubMed, and IEEE for paper search and summarization via LangChain and the Groq API.",
    tech: ["Django", "Python", "LangChain", "Groq", "PostgreSQL"],
    category: "backend",
    github: "https://github.com/umairinayat/paper-parser-",
    featured: false,
  },
  {
    id: "postpilot-ai",
    title: "PostPilot AI",
    description: "AI-powered social media post generation and scheduling tool.",
    tech: ["TypeScript", "LLMs", "Next.js"],
    category: "backend",
    github: "https://github.com/umairinayat/PostPilot-AI",
    featured: false,
  },

  // Agents, LLMs & GenAI
  {
    id: "cua-trajectories",
    title: "CUA Trajectories",
    description:
      "End-to-end framework for recording, replaying, and validating Computer Use Agent trajectories, building SFT-ready datasets from file, scripting, API, and browser workflows.",
    tech: ["Python", "Agents", "Datasets", "Automation"],
    category: "opensource",
    github: "https://github.com/umairinayat/cua-trajectories",
    featured: false,
  },
  {
    id: "humanizer",
    title: "Humanizer",
    description:
      "QLoRA fine-tuning pipeline for natural text generation that pulls human-written text from 5 Hugging Face datasets and trains a LoRA adapter on Llama 3.2 3B.",
    tech: ["Python", "PyTorch", "QLoRA", "Llama 3.2"],
    category: "ml",
    github: "https://github.com/umairinayat/humanizer",
    featured: false,
  },
  {
    id: "mash-humanizer",
    title: "MASH Humanizer",
    description:
      "End-to-end SFT + DPO training pipeline for humanizing AI-generated text, with LoRA checkpoints and GGUF export for local inference.",
    tech: ["Python", "SFT", "DPO", "GGUF"],
    category: "ml",
    github: "https://github.com/umairinayat/mash-humanizer",
    featured: false,
  },
  {
    id: "ai-detection",
    title: "AI Detection",
    description:
      "Multi-component AI text detection system inspired by GPTZero, combining GPT-2 perplexity, burstiness scoring, and a fine-tuned DeBERTa-v3 / Qwen2.5-3B classifier.",
    tech: ["Python", "DeBERTa", "Qwen2.5", "Transformers"],
    category: "ml",
    github: "https://github.com/umairinayat/AI-Detection",
    featured: false,
  },
  {
    id: "ai-text-detection",
    title: "AI Text Detection with XAI",
    description:
      "Explainability framework reaching 98.4% binary and 86.8% 12-class accuracy using RoBERTa embeddings with stylometric features, LIME, SHAP, and Captum.",
    tech: ["Python", "PyTorch", "RoBERTa", "LIME", "SHAP"],
    category: "research",
    github: "https://github.com/umairinayat/ai-text-detection-lime-shap",
    featured: false,
  },
  {
    id: "document-intelligence",
    title: "Document Intelligence",
    description:
      "Scalable RAG pipeline with multi-source document ingestion (PDF, DOCX, HTML, images) and semantic search over vector embeddings, combining dense and sparse hybrid retrieval. Tuned with chunking strategies, re-ranking, and query augmentation, containerized for reproducible ML-ready deployment.",
    tech: ["FastAPI", "RAG", "PostgreSQL", "MongoDB", "Docker"],
    category: "backend",
    github: "https://github.com/umairinayat/document-intelligence",
    featured: true,
  },
  {
    id: "codet5-docstring",
    title: "CodeT5 Docstring Generator",
    description:
      "Automatic Python docstring generation with CodeT5, shipped with a REST API, demo interface, and model evaluation harness.",
    tech: ["Python", "CodeT5", "Transformers", "REST API"],
    category: "ml",
    github: "https://github.com/umairinayat/codet5-docstring-generator",
    featured: false,
  },
  {
    id: "relationship-counseling",
    title: "Relationship Counseling AI",
    description:
      "Production-grade, privacy-first counseling assistant with three layers of safety guardrails and epistemic humility controls.",
    tech: ["Python", "LLMs", "Safety", "Cloud"],
    category: "ml",
    github: "https://github.com/umairinayat/relationship-counseling-cloud",
    featured: false,
  },

  // Computer vision & applied ML
  {
    id: "emotiease",
    title: "EmotiEase",
    description:
      "Mental health mobile app with a personalized AI chatbot. LLaMA 2 fine-tuned on therapist-client data and quantized for efficient mobile deployment.",
    tech: ["Flutter", "Python", "FastAPI", "LLaMA 2", "Azure"],
    category: "ml",
    github: "https://github.com/umairinayat/Emotiease",
    live: "https://huggingface.co/spaces/umairinayat/emotiease",
    featured: false,
  },
  {
    id: "retinal-vessel",
    title: "Retinal Vessel Segmentation",
    description:
      "Vision Mamba + UNETR architecture for retinal vessel segmentation in medical imaging.",
    tech: ["Python", "PyTorch", "Vision Mamba", "UNETR"],
    category: "research",
    github:
      "https://github.com/umairinayat/Retinal-vessel-segmentation-using-deep-learning-Vision-Mamaba-with-UNETR",
    featured: false,
  },
  {
    id: "deca-mask-recommender",
    title: "DECA Mask Recommender",
    description:
      "AI-powered CPAP mask fitting using DECA 3D face reconstruction to recommend the right mask geometry per patient.",
    tech: ["Python", "DECA", "3D Vision", "PyTorch"],
    category: "ml",
    github: "https://github.com/umairinayat/deca-mask-recommender",
    featured: false,
  },
  {
    id: "magface-active-learning",
    title: "MagFace Active Learning",
    description:
      "Active learning loop over MagFace embeddings to cut labeling cost in face recognition datasets.",
    tech: ["Python", "MagFace", "Active Learning"],
    category: "ml",
    github: "https://github.com/umairinayat/magface-active-learning",
    featured: false,
  },
  {
    id: "vit-from-scratch",
    title: "Vision Transformer from Scratch",
    description:
      "PyTorch ViT implementation with Tiny/Small/Base variants, Mixup/CutMix augmentation, and LR scheduling on CIFAR-100.",
    tech: ["Python", "PyTorch", "ViT", "CIFAR-100"],
    category: "ml",
    github: "https://github.com/umairinayat/vit-from-scratch-cifar-100-dataset",
    featured: false,
  },
  {
    id: "gender-classification",
    title: "Gender Classification",
    description:
      "YOLOv11 face detection with EfficientNet V2 classification, MTCNN preprocessing, and a real-time pipeline.",
    tech: ["Python", "YOLO", "EfficientNet", "MTCNN"],
    category: "ml",
    github: "https://github.com/umairinayat/gender-classification-yolo-efficientnet",
    featured: false,
  },
  {
    id: "silver-sentiment",
    title: "Silver Sentiment",
    description:
      "FinBERT-powered financial sentiment pipeline ingesting 500+ articles per day from 18 sources, with a multi-signal weighted macro scoring system (DXY, yields, oil, VIX) and entity-level aggregation. Real-time news feeds a live gold and silver calculation surfaced on a Streamlit dashboard.",
    tech: ["FinBERT", "Flask", "SQLite", "Streamlit"],
    category: "ml",
    github: "https://github.com/umairinayat/silver-sentiment",
    featured: false,
  },
  {
    id: "cuda-100-days",
    title: "CUDA 100 Days",
    description:
      "GPU kernel programming challenge. Writing CUDA kernels from scratch to build deep understanding of GPU computing.",
    tech: ["CUDA", "C++", "GPU Programming"],
    category: "ml",
    github: "https://github.com/umairinayat/cuda-100-days",
    featured: false,
  },
  {
    id: "flappy-bird-neat",
    title: "Flappy Bird NEAT & RL",
    description:
      "Training agents to play Flappy Bird using the NEAT evolutionary algorithm against a reinforcement learning baseline.",
    tech: ["Python", "NEAT", "Reinforcement Learning", "Pygame"],
    category: "ml",
    github: "https://github.com/umairinayat/flappy-bird-neat-rl",
    featured: false,
  },

  // Academic
  {
    id: "minilangpp",
    title: "MiniLang++ Compiler",
    description:
      "Full compiler across all six phases: lexing, parsing, semantic analysis, IR generation, optimization, and x86-64 assembly output. 4000+ LOC.",
    tech: ["Python", "Compiler Design", "x86-64"],
    category: "academic",
    github: "https://github.com/umairinayat/MiniLangPP-Compiler",
    live: "https://minilangpp-compiler-production.up.railway.app",
    featured: false,
  },
  {
    id: "transformer-from-scratch",
    title: "Transformer from Scratch",
    description:
      "PyTorch Transformer built from first principles: scaled dot-product attention, multi-head attention, positional encoding, and the full encoder-decoder stack.",
    tech: ["Python", "PyTorch", "Transformers"],
    category: "academic",
    github: "https://github.com/umairinayat/Transformer-From-Scratch-PyTorch",
    featured: false,
  },
  {
    id: "banking-system",
    title: "Banking Management System",
    description: "OOP semester project covering full banking operations. 32 stars on GitHub.",
    tech: ["C++", "OOP"],
    category: "academic",
    github: "https://github.com/umairinayat/Banking-management-system",
    featured: false,
  },
  {
    id: "dsa",
    title: "DSA in C++",
    description:
      "Data structures and algorithms reference implementations in C++, used by students across the university.",
    tech: ["C++", "Algorithms"],
    category: "academic",
    github: "https://github.com/umairinayat/DSA",
    featured: false,
  },
];
