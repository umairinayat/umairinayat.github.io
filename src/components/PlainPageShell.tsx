import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

/**
 * Minimal chrome for the project subpages. Deliberately plain: no gradients,
 * no motion, just a back link and readable text.
 */
export function PlainPageShell({
  backHref = "/",
  backLabel = "Back to home",
  children,
}: {
  backHref?: string;
  backLabel?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-[var(--surface-border)]">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-violet-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {backLabel}
          </Link>
          <Link href="/" className="text-sm font-medium">
            {siteConfig.name}
          </Link>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-[var(--surface-border)] mt-24">
        <div className="max-w-4xl mx-auto px-6 py-8 flex flex-wrap items-center justify-between gap-4 text-sm text-[var(--muted)]">
          <span>
            {siteConfig.name}, {siteConfig.title}
          </span>
          <div className="flex gap-5">
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-violet-400 transition-colors"
            >
              GitHub
            </a>
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-violet-400 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={siteConfig.social.huggingface}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-violet-400 transition-colors"
            >
              Hugging Face
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
