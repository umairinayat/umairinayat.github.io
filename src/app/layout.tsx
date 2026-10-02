import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "Umair Inayat | Agentic AI Engineer",
  description:
    "Portfolio of Umair Inayat, Agentic AI Engineer at Spark AI. Autonomous multi-agent systems, LLM automation, RAG pipelines, and applied ML across 50+ repositories and published Hugging Face models.",
  keywords: [
    "Umair Inayat",
    "Agentic AI Engineer",
    "AI Engineer",
    "Backend Engineer",
    "Generative AI",
    "RAG",
    "AI Agents",
    "Machine Learning",
    "PyTorch",
    "Computer Vision",
    "NLP",
    "LLMs",
    "Portfolio",
  ],
  authors: [{ name: "Umair Inayat" }],
  openGraph: {
    title: "Umair Inayat | Agentic AI Engineer",
    description:
      "Agentic AI Engineer at Spark AI. 50+ repositories across multi-agent systems, RAG pipelines, computer vision, and applied ML research.",
    url: "https://umairinayat.github.io",
    siteName: "Umair Inayat Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Umair Inayat | Agentic AI Engineer",
    description:
      "Agentic AI Engineer at Spark AI. Multi-agent systems, RAG pipelines, computer vision, and applied ML.",
    creator: "@umairianyat",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Umair Inayat",
  url: "https://umairinayat.github.io",
  jobTitle: "Agentic AI Engineer",
  worksFor: { "@type": "Organization", name: "Spark AI" },
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "University of Management and Technology",
  },
  sameAs: [
    "https://github.com/umairinayat",
    "https://www.linkedin.com/in/umairinayat/",
    "https://huggingface.co/umairinayat",
    "https://x.com/umairianyat",
    "https://www.kaggle.com/umairinayat",
  ],
  knowsAbout: [
    "Agentic AI",
    "AI Agent Orchestration",
    "Backend Development",
    "Generative AI",
    "Retrieval-Augmented Generation",
    "AI Agents",
    "Large Language Models",
    "Computer Vision",
    "Machine Learning",
    "Deep Learning",
    "Natural Language Processing",
    "PyTorch",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${jetbrains.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
