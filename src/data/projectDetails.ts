/**
 * Long-form write-ups for the main projects. Every project whose id appears
 * here gets its own static page at /projects/<id>/, and its card on the
 * landing page links through to it.
 */

export interface DetailSection {
  heading: string;
  body?: string;
  bullets?: string[];
}

export interface ProjectDetail {
  /** Matches Project.id in projects.ts */
  id: string;
  tagline: string;
  /** Intro paragraphs, rendered above everything else. */
  overview: string[];
  /** Headline numbers. Shown as a plain label/value table. */
  metrics?: { label: string; value: string }[];
  sections: DetailSection[];
  stack: { group: string; items: string[] }[];
  role?: string;
}

export const projectDetails: ProjectDetail[] = [
  {
    id: "radisist",
    tagline:
      "AI radiology platform that routes a scan to the right model, segments it, and writes the report.",
    role: "Final year project, University of Management and Technology. Placed in the top 10 of 160 projects.",
    overview: [
      "Radisist takes a medical image, works out what kind of scan it is, sends it to the model trained for that modality, produces a segmentation mask and a heatmap, and then writes a structured radiology report from the result. The point was to remove the step where a human has to pick the correct model before anything useful happens.",
      "The system covers 7 imaging modalities. A BiomedCLIP-based router classifies the incoming scan, and per-modality UNet++ segmentation models handle the actual analysis. Every run is persisted with its routing decision, classification output, segmentation result, heatmap, and an audit trail, so a report can always be traced back to the exact models that produced it.",
    ],
    metrics: [
      { label: "Modality router test accuracy", value: "100%" },
      { label: "Router training images", value: "14,000" },
      { label: "Segmentation accuracy", value: "95%" },
      { label: "Dice score", value: "88.5%" },
      { label: "Imaging modalities", value: "7" },
    ],
    sections: [
      {
        heading: "How a scan flows through the system",
        bullets: [
          "The user signs in and lands on an upload workspace.",
          "The Django backend serves sample images per modality so a scan can be tried without uploading patient data.",
          "The router returns a modality recommendation with its confidence.",
          "Full analysis runs the matched segmentation model and generates a heatmap.",
          "The routing result, classification result, segmentation mask, heatmap, and audit trail are all written to PostgreSQL.",
          "A structured AI report is generated from the stored results.",
        ],
      },
      {
        heading: "Architecture",
        body: "The repository is a monorepo with three deployable pieces. A legacy standalone FastAPI pipeline holds the original inference code and is still used for direct model runs. A Django backend owns authentication, scans, reports, and the pipeline endpoints, and is the service the product actually talks to. A React frontend provides the clinician-facing workspace.",
      },
      {
        heading: "Models",
        body: "The trained models are published to Hugging Face rather than baked into the image, so the serving layer pulls versioned weights and the training work stays reproducible and separately citable.",
      },
    ],
    stack: [
      { group: "Models", items: ["PyTorch", "BiomedCLIP", "UNet++", "segmentation-models-pytorch"] },
      { group: "Backend", items: ["Django", "Django REST Framework", "FastAPI", "PostgreSQL"] },
      { group: "Frontend", items: ["React"] },
      { group: "Distribution", items: ["Hugging Face Hub"] },
    ],
  },

  {
    id: "deepcontext",
    tagline: "Hierarchical memory for AI agents, published on PyPI and used by outside developers.",
    role: "Author and maintainer. Accepted into the Z.ai for Startups program with this project.",
    overview: [
      "Agents forget. The usual fix is to stuff more text into the context window, which gets expensive and stops working once the history is long enough. DeepContext stores agent memory as a hierarchical concept graph instead of a flat log, so retrieval can walk the graph rather than scan everything.",
      "It is installable with pip install deepcontext, fully async, and covered by 179 tests. It ships as a library first, with a FastAPI service and a React dashboard on top for people who want to run it as infrastructure rather than import it.",
    ],
    metrics: [
      { label: "Tests", value: "179" },
      { label: "Distribution", value: "PyPI" },
      { label: "API surface", value: "Fully async" },
    ],
    sections: [
      {
        heading: "Retrieval model",
        bullets: [
          "Memories are organised into a hierarchical concept graph rather than a flat list.",
          "Breadth-first traversal pulls in related concepts around a hit instead of returning it in isolation.",
          "Hybrid retrieval fuses ranked result sets with Reciprocal Rank Fusion, so semantic and keyword matches both contribute.",
        ],
      },
      {
        heading: "What ships",
        bullets: [
          "The Python library, which is the primary interface.",
          "A FastAPI service for running it as a shared memory backend.",
          "A React dashboard for inspecting what an agent actually remembered.",
          "PostgreSQL for persistence.",
        ],
      },
      {
        heading: "Adoption",
        body: "The package is on PyPI and has been picked up by developers outside the project. It is also what got the work into the Z.ai for Startups program, which provides dedicated technical support, priority API access, and early model access.",
      },
    ],
    stack: [
      { group: "Core", items: ["Python", "asyncio", "PostgreSQL"] },
      { group: "Service", items: ["FastAPI"] },
      { group: "Dashboard", items: ["React", "TypeScript"] },
      { group: "Release", items: ["PyPI", "pytest"] },
    ],
  },

  {
    id: "specter-ai",
    tagline: "A screen and meeting copilot that is invisible to screen share.",
    overview: [
      "Specter AI is a desktop overlay that reads what is on your screen and hears what is being said, then answers questions about it. The distinguishing property is that the overlay does not appear in screen recordings or shared screens, so it can sit on top of a call without the other participants seeing it.",
      "It is open source and provider-agnostic. It was built as a free alternative to the closed commercial tools in this space.",
    ],
    sections: [
      {
        heading: "Staying invisible",
        body: "Invisibility is handled per platform. On macOS the window is created as a panel at screen-saver level, which keeps it above other windows while excluded from capture. On Windows it uses content protection, which tells the compositor not to include the window in captures.",
      },
      {
        heading: "Reading the screen",
        body: "OCR runs through Tesseract.js on a worker thread, so recognising text on screen does not block the interface.",
      },
      {
        heading: "Hearing the room",
        bullets: [
          "Audio is transcribed with Whisper every 10 seconds.",
          "Transcription can be pointed at Groq, OpenAI, or a custom endpoint.",
          "A rolling buffer keeps roughly the last 60 seconds of transcript as context.",
        ],
      },
      {
        heading: "Model access",
        body: "Requests go through OpenRouter, which exposes over 500 models. Responses stream, and the interface shows the running token count and cost so the price of a session is visible while it happens. Playbooks let a prompt setup be saved and reused for a recurring kind of call.",
      },
    ],
    stack: [
      { group: "App", items: ["Electron 33+", "React 18", "TypeScript 5"] },
      { group: "Perception", items: ["Tesseract.js", "Whisper"] },
      { group: "Models", items: ["OpenRouter", "Groq", "OpenAI"] },
    ],
  },

  {
    id: "veriaudit",
    tagline:
      "Smart contract auditing that proves the finding is exploitable and writes the attestation on-chain.",
    overview: [
      "Most automated smart contract scanners produce a list of maybes. VeriAudit only reports a vulnerability after it has generated a proof-of-concept exploit and run it, and it binds the resulting audit to the exact bytecode that was audited, so an attestation cannot be quietly reused for different code.",
      "It is built as three pillars: an on-chain registry and attestation layer, an AI analysis layer, and a static analysis and exploit validation layer.",
    ],
    sections: [
      {
        heading: "On-chain layer",
        bullets: [
          "A Solidity AuditRegistry holds the auditor registry and staking.",
          "Attestations are signed with EIP-712.",
          "Verification is trustless: verifyBytecode compares against EXTCODEHASH, so the attestation is bound to the deployed code.",
          "Reports are pinned to IPFS.",
          "The contracts are covered by 19 tests.",
        ],
      },
      {
        heading: "AI layer",
        body: "An ML risk model scores the contract, an LLM reasons over the flagged regions, and the system then synthesizes a Foundry proof-of-concept for the candidate issue. The provider is not fixed, so the reasoning model can be swapped.",
      },
      {
        heading: "Static analysis and validation",
        body: "Slither runs alongside custom detectors, with findings mapped to the SWC taxonomy. Candidate exploits are then executed under Foundry to confirm they actually work. The first version validates reentrancy-eth and suicidal.",
      },
      {
        heading: "Pipeline",
        body: "Ingest, fingerprint, static analysis, ML risk, LLM reasoning, exploit proof-of-concept, classify, assemble under a keccak256 hash, attest, verify.",
      },
      {
        heading: "Layout",
        bullets: [
          "contracts: the Solidity registry and attestation logic.",
          "worker: the FastAPI analysis worker.",
          "orchestrator: a TypeScript Fastify service coordinating the pipeline.",
          "frontend: Vite and React with wagmi and viem for wallet interaction.",
          "eval: the benchmark harness.",
        ],
      },
    ],
    stack: [
      { group: "Contracts", items: ["Solidity", "Foundry", "EIP-712", "IPFS"] },
      { group: "Analysis", items: ["Python", "FastAPI", "Slither", "LLMs"] },
      { group: "Orchestration", items: ["TypeScript", "Fastify"] },
      { group: "Frontend", items: ["Vite", "React", "wagmi", "viem"] },
    ],
  },

  {
    id: "agenttrace",
    tagline: "Observability for multi-agent systems, including behavioral drift detection.",
    overview: [
      "Once a system has several agents calling each other, working out why it produced a given answer becomes guesswork. AgentTrace records every step, decision, tool call, and cost across a run, and presents them as a single trace you can read.",
      "It is open source, self-hosted, published on PyPI as agenttrace, and requires no configuration to start collecting.",
    ],
    sections: [
      {
        heading: "What it tracks",
        bullets: [
          "Full trace visibility across every step and decision in a run.",
          "Behavioral drift detection, which flags when an agent starts behaving differently from its established pattern.",
          "Cost tracking per run and per agent.",
          "Latency profiling on a Gantt-style timeline, so the slow leg of a run is obvious.",
        ],
      },
      {
        heading: "Frameworks supported",
        body: "LangChain, LangGraph, CrewAI, AutoGen, Ollama, the OpenAI Agents SDK, and custom agents.",
      },
      {
        heading: "Deployment",
        body: "Self-hosted with zero configuration required to begin. Traces stay on infrastructure you control, which matters when the traces contain the prompts and documents the agents were working on.",
      },
    ],
    stack: [
      { group: "SDK", items: ["Python", "PyPI"] },
      { group: "Backend", items: ["Node.js", "TypeScript"] },
      { group: "Dashboard", items: ["React"] },
      {
        group: "Integrations",
        items: ["LangChain", "LangGraph", "CrewAI", "AutoGen", "Ollama", "OpenAI Agents SDK"],
      },
    ],
  },

  {
    id: "sehat-guftagu",
    tagline: "Bilingual Urdu and English clinical assistant built on a multi-agent LangGraph backend.",
    overview: [
      "Sehat Guftagu is a clinical web app for patients who are more comfortable in Urdu than English. It handles triage, symptom analysis, and report generation through voice or text in either language, and routes anything urgent to a doctor rather than answering it.",
      "The reasoning is split across 5 specialized LangGraph agents rather than one prompt, so triage, symptom analysis, knowledge retrieval, report writing, and escalation are separately testable.",
    ],
    sections: [
      {
        heading: "Clinical flow",
        bullets: [
          "Patients interact in Urdu or English, by voice or text.",
          "Emergency triage detects red flags and escalates instead of continuing the conversation.",
          "RAG over a medical knowledge base grounds the answers.",
          "Consultations are written up as SOAP reports.",
          "A doctor portal lets clinicians review, approve, and prescribe.",
        ],
      },
      {
        heading: "Agent design",
        body: "Five modular LangGraph agents handle the pipeline. Model output is parsed into structured objects with entity extraction rather than being handed back as free text, which is what makes storage, review, and the doctor portal possible.",
      },
      {
        heading: "Data",
        body: "PostgreSQL through Prisma for records, Pinecone for the vector index behind retrieval.",
      },
    ],
    stack: [
      { group: "Backend", items: ["FastAPI", "LangGraph", "Prisma", "PostgreSQL"] },
      { group: "Models", items: ["Groq LLaMA", "Pinecone", "ElevenLabs"] },
      { group: "Frontend", items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4"] },
    ],
  },

  {
    id: "face-match-system",
    tagline: "Production face recognition SDK: detect, embed, and search at scale.",
    overview: [
      "A packaged face recognition library, distributed as FaceLib, that takes an image and either indexes the faces in it or searches for them. It pairs RetinaFace detection with MagFace embeddings and stores vectors in Qdrant, so matching stays fast as the gallery grows.",
      "It is designed to be imported, not demoed. The public surface is small and the configuration lives in one file.",
    ],
    sections: [
      {
        heading: "API",
        bullets: [
          "FaceLibrary(config_path, debug_save_faces) constructs the client.",
          "index(image, image_id, metadata) detects, embeds, and stores every face in an image.",
          "search_by_image(image, top_k, metadata_filter) returns matches as point_id, image_id, score, and metadata.",
        ],
      },
      {
        heading: "Pipeline",
        body: "RetinaFace locates faces, MagFace produces quality-aware embeddings, and Qdrant handles approximate nearest neighbour search. Metadata filters let a search be scoped without a second pass.",
      },
      {
        heading: "Requirements",
        body: "Python 3.9 or newer, a Qdrant instance, and the MagFace weights at models/magface_epoch_00025.pth.",
      },
    ],
    stack: [
      { group: "Detection", items: ["RetinaFace"] },
      { group: "Embeddings", items: ["MagFace", "PyTorch"] },
      { group: "Search", items: ["Qdrant"] },
      { group: "Packaging", items: ["Python 3.9+"] },
    ],
  },

  {
    id: "xdenseqnet",
    tagline:
      "Quantum-enhanced, explainable DenseNet for monkeypox skin lesion classification. Beats every classical baseline tested.",
    overview: [
      "XDenseQNet classifies monkeypox skin lesions across 4 classes on the MSID dataset. The architecture is a DenseNet121 backbone with CBAM attention, feeding a parameterised quantum circuit of 4 qubits and 2 layers as the classification head.",
      "The result outperforms every classical baseline it was compared against, including ConvNeXt-Tiny, EfficientNet-B0, and Swin-Tiny, while running inference in under 10 milliseconds.",
    ],
    metrics: [
      { label: "Accuracy", value: "95.83%" },
      { label: "F1 score", value: "0.9470" },
      { label: "Precision", value: "0.9468" },
      { label: "Recall", value: "0.9531" },
      { label: "ROC-AUC", value: "0.9945" },
      { label: "Inference time", value: "9.85 ms" },
    ],
    sections: [
      {
        heading: "Against classical baselines",
        bullets: [
          "XDenseQNet: 95.83%",
          "ConvNeXt-Tiny: 94.17%",
          "EfficientNet-B0: 92.50%",
          "MobileNet-V2: 92.50%",
          "ResNet50: 90.83%",
          "Swin-Tiny: 90.00%",
          "ResNet18: 88.33%",
          "VGG16: 87.50%",
        ],
      },
      {
        heading: "Ablation",
        body: "Removing the quantum head drops accuracy from 95.83% to 90.00%. Removing both CBAM and the quantum head gives 88.33%. Swapping the head for an SVM with an RBF kernel gives 82.50%. The quantum circuit is doing real work rather than decorating the architecture.",
      },
      {
        heading: "Explainability",
        body: "The X in the name is the explainability component. The model exposes attention and attribution maps so a prediction can be inspected against the lesion it was made from, which is the minimum bar for anything medical.",
      },
    ],
    stack: [
      { group: "Quantum", items: ["PennyLane 0.36+"] },
      { group: "Deep learning", items: ["PyTorch 2.1+", "DenseNet121", "CBAM"] },
      { group: "Data", items: ["MSID dataset"] },
    ],
  },

  {
    id: "document-intelligence",
    tagline: "A RAG pipeline built for messy real-world document sets.",
    overview: [
      "Document Intelligence ingests documents in whatever form they arrive, PDF, DOCX, HTML, or scanned images, and makes them searchable by meaning rather than by keyword. It exists because most RAG demos assume clean plain text and most real corpora are not that.",
      "Retrieval is hybrid, combining dense vector similarity with sparse lexical matching, so exact identifiers and paraphrased questions both work.",
    ],
    sections: [
      {
        heading: "Ingestion",
        body: "Multi-source ingestion handles PDF, DOCX, HTML, and images, normalising them into a single chunked representation before embedding.",
      },
      {
        heading: "Retrieval quality",
        bullets: [
          "Hybrid dense and sparse retrieval.",
          "Chunking strategies tuned against the corpus rather than left at defaults.",
          "Re-ranking applied to the candidate set.",
          "Query augmentation to widen recall on short or ambiguous questions.",
        ],
      },
      {
        heading: "Deployment",
        body: "Containerized end to end, so an environment can be reproduced exactly. PostgreSQL and MongoDB back the metadata and document stores, with a FastAPI service in front.",
      },
    ],
    stack: [
      { group: "Service", items: ["FastAPI", "Python"] },
      { group: "Retrieval", items: ["Vector embeddings", "Hybrid search", "Re-ranking"] },
      { group: "Storage", items: ["PostgreSQL", "MongoDB"] },
      { group: "Infra", items: ["Docker"] },
    ],
  },
];

export const detailIds = new Set(projectDetails.map((d) => d.id));

export function getProjectDetail(id: string): ProjectDetail | undefined {
  return projectDetails.find((d) => d.id === id);
}
