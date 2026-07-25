export interface Competition {
  title: string;
  position: string;
  description: string;
  year: number;
}

export interface Award {
  title: string;
  subtitle: string;
}

export interface Certification {
  title: string;
  issuer: string;
}

export const competitions: Competition[] = [
  {
    title: "Radisist — Final Year Project",
    position: "Top 10",
    description: "Ranked in the top 10 of 160 FYP projects at UMT — AI radiology diagnostics",
    year: 2026,
  },
  {
    title: "TechnoVerse Comsat ML Competition",
    position: "3rd",
    description: "66 tree species classification with 118k instances",
    year: 2025,
  },
  {
    title: "SofTech 2025 ML Challenge",
    position: "4th",
    description: "Hospital readmission prediction — FAST Lahore, national-level",
    year: 2025,
  },
];

export const awards: Award[] = [
  { title: "Merit Award", subtitle: "Fall 2023" },
  { title: "Dean's Award", subtitle: "Fall 2023" },
  { title: "Rector's Award", subtitle: "Fall 2024 — 4.0 GPA" },
  { title: "Merit Award", subtitle: "Spring 2025" },
];

export const certifications: Certification[] = [
  { title: "Microsoft Certified: Azure Data Fundamentals", issuer: "Microsoft" },
  { title: "Machine Learning Specialization", issuer: "Andrew Ng / Coursera" },
  { title: "Deep Learning Specialization", issuer: "Coursera" },
  { title: "Advanced Learning Algorithms", issuer: "DeepLearning.AI" },
  { title: "Data Scientist in Python", issuer: "DataCamp" },
  { title: "MLOps Bootcamp", issuer: "10+ End-to-End ML Projects" },
];
