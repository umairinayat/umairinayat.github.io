export interface SkillCategory {
  title: string;
  color: "violet" | "blue" | "cyan" | "emerald";
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "AI & GenAI",
    color: "violet",
    skills: [
      "LLM APIs",
      "RAG Pipelines",
      "Agentic Workflows",
      "Prompt Engineering",
      "LangChain",
      "LangGraph",
      "Fine-Tuning (LoRA / QLoRA)",
      "SFT & DPO",
      "Model Quantization",
      "Hugging Face",
      "Vector Databases",
      "Qdrant",
    ],
  },
  {
    title: "Backend & APIs",
    color: "blue",
    skills: [
      "Node.js",
      "Ruby on Rails",
      "Python",
      "FastAPI",
      "Django",
      "REST APIs",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Celery",
      "System Design",
      "Auth & Security",
    ],
  },
  {
    title: "ML & Computer Vision",
    color: "cyan",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "Transformers",
      "YOLO",
      "Vision Transformers",
      "Medical Imaging",
      "NLP",
      "Explainable AI",
      "CUDA",
      "scikit-learn",
      "Streamlit",
    ],
  },
  {
    title: "Frontend & Infra",
    color: "emerald",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Flutter",
      "Docker",
      "AWS",
      "Azure",
      "CI/CD",
      "Git",
      "Linux",
      "C++",
    ],
  },
];
