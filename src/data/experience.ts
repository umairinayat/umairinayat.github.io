export interface TimelineItem {
  title: string;
  organization: string;
  organizationUrl?: string;
  logo?: string;
  period: string;
  description: string;
  type: "experience" | "education" | "leadership";
}

export const timelineItems: TimelineItem[] = [
  {
    title: "Agentic AI Engineer",
    organization: "Spark AI — Dubai, UAE",
    organizationUrl: "https://sparkai.ae/",
    logo: "/images/spark-ai-logo.png",
    period: "Sep 2026 - Present",
    description:
      "Designing and building autonomous AI agents and LLM-powered automation for real-world businesses at Spark AI, a Dubai-based AI automation and consulting agency. Architecting multi-step agent orchestration with n8n, LangGraph, and Claude/OpenAI APIs, CRM-integrated lead qualification agents, RAG pipelines, computer vision extensions for document/image tasks, and Slack/CRM human-in-the-loop escalation flows. Owning the agent lifecycle end-to-end: prototyping, testing, deployment, and monitoring.",
    type: "experience",
  },
  {
    title: "AI Full Stack Engineer",
    organization: "A'sTechware",
    period: "Jan 2026 - Aug 2026",
    description:
      "Built AI-powered applications, backend systems, and automation platforms for production use. Designed backends and APIs in Node.js and Ruby on Rails with React on the frontend, and integrated LLMs and GenAI into real business workflows: prompt engineering, RAG pipelines, agentic workflows, and vector databases.",
    type: "experience",
  },
  {
    title: "Teaching Assistant",
    organization: "University of Management and Technology",
    period: "Oct 2025 - Jul 2026",
    description:
      "TA for Deep Learning and Theory of Automata. Assisted with labs in Python, PyTorch, and TensorFlow, conducted graded assessments, and gave one-on-one guidance on neural networks and automata design.",
    type: "experience",
  },
  {
    title: "AI/ML Intern",
    organization: "Texense",
    period: "Jul 2025 - Sep 2025",
    description:
      "Selected for the Texense Summer Internship Program 2025. Contributed to production-level AI/ML solutions under industry mentorship, focusing on model development, optimization, and deployment.",
    type: "experience",
  },
  {
    title: "Teaching Assistant",
    organization: "University of Management and Technology",
    period: "Mar 2024 - Oct 2025",
    description:
      "Assisted in teaching OOP, Data Structures, Database Systems, ML/DL, and Operating Systems. Mentored students in complex programming concepts.",
    type: "experience",
  },
  {
    title: "Peer Mentor",
    organization: "University of Management and Technology",
    period: "Nov 2023 - Feb 2024",
    description: "Peer tutor for Programming Fundamentals in Fall 2023.",
    type: "experience",
  },
  {
    title: "BS Computer Science, Graduated",
    organization: "University of Management and Technology",
    period: "2022 - 2026",
    description:
      "Graduated with a 3.82/4.0 CGPA and four merit awards, including the Dean's Award and the Rector's Award for a 4.0 semester. Final year project Radisist placed in the top 10 out of 160 projects. Coursework: ML/DL, NLP, Data Structures, Software Engineering, Databases, OS.",
    type: "education",
  },
  {
    title: "Pre-Engineering",
    organization: "Punjab College of Engineering & Technology",
    period: "2020 - 2022",
    description: "High school diploma with Grade A in Pre-Engineering.",
    type: "education",
  },
  {
    title: "Beta Microsoft Student Ambassador",
    organization: "Microsoft",
    period: "Jan 2024 - Dec 2025",
    description:
      "Global campus leader helping create tech communities and share technical knowledge. Organized the Connect Lahore MLSA Summit uniting 15 universities.",
    type: "leadership",
  },
  {
    title: "Strategy Co-Lead",
    organization: "MLSA Lahore",
    period: "2025",
    description:
      "Drove initiatives and community experiences as Strategy Co-Lead at the Microsoft Learn Student Ambassadors Lahore chapter.",
    type: "leadership",
  },
  {
    title: "AI/ML Team Lead",
    organization: "Google Developer Group on Campus, UMT",
    period: "2026",
    description:
      "Led the AI/ML team, helping students understand, build, and apply machine learning beyond theory.",
    type: "leadership",
  },
  {
    title: "Z.ai for Startups Program",
    organization: "Z.ai",
    period: "2026",
    description:
      "Accepted into Z.ai for Startups with DeepContext. Receiving dedicated technical support, priority API access, and early model access.",
    type: "leadership",
  },
];
