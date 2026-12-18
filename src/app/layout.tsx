import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import Navbar from "@/components/Navbar";
import { siteConfig } from "@/data/siteConfig";
import { PALETTE_BOOT_SCRIPT } from "@/lib/palettes";
import "./globals.css";

const sans = Space_Grotesk({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

const title = `${siteConfig.name} | ${siteConfig.title}`;
const shortDescription = `${siteConfig.title} at ${siteConfig.employer.name}. 50+ repositories across multi-agent systems, RAG pipelines, computer vision, and applied ML research.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title,
  description: shortDescription,
  keywords: [
    siteConfig.name,
    siteConfig.title,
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
  authors: [{ name: siteConfig.name }],
  openGraph: {
    title,
    description: shortDescription,
    url: siteConfig.url,
    siteName: `${siteConfig.name} Portfolio`,
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: shortDescription,
    images: ["/og-image.png"],
    creator: "@umairianyat",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: siteConfig.url,
  jobTitle: siteConfig.title,
  worksFor: { "@type": "Organization", name: siteConfig.employer.name },
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "University of Management and Technology",
  },
  sameAs: Object.values(siteConfig.social),
  knowsAbout: [
    "Agentic AI",
    "AI Agent Orchestration",
    "Backend Development",
    "Generative AI",
    "Retrieval-Augmented Generation",
    "Large Language Models",
    "Computer Vision",
    "Machine Learning",
    "Deep Learning",
    "Natural Language Processing",
    "PyTorch",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="palette-1" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PALETTE_BOOT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Entrance animations start hidden; show everything when JS is off. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className={`${sans.variable} ${mono.variable} flex min-h-screen flex-col font-sans`}>
        <MotionProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
