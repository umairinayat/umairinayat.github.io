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
  title: "Umair Inayat | AI & Backend Full-Stack Engineer",
  description:
    "Portfolio of Umair Inayat — AI Full Stack Engineer at A'sTechware. Backend systems, RAG pipelines, agentic workflows, and applied ML across 50+ repositories and published Hugging Face models.",
  keywords: [
    "Umair Inayat",
    "AI Full Stack Engineer",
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
    title: "Umair Inayat | AI & Backend Full-Stack Engineer",
    description:
      "Backend, AI, and GenAI engineer at A'sTechware. 50+ repositories across RAG systems, AI agents, computer vision, and applied ML research.",
    url: "https://umairinayat.github.io",
    siteName: "Umair Inayat Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Umair Inayat | AI & Backend Full-Stack Engineer",
    description:
      "Backend, AI, and GenAI engineer at A'sTechware. RAG systems, AI agents, computer vision, and applied ML.",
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
  jobTitle: "AI Full Stack Engineer",
  worksFor: { "@type": "Organization", name: "A'sTechware" },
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
