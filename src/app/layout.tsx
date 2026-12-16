import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { RecentTracker } from "@/components/personal/RecentTracker";
import { AuthorityLegend } from "@/components/source/Source";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz", "wdth"], variable: "--font-display-face", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Shortcut: Everything UI/UX, without the rabbit hole", template: "%s | Shortcut" },
  description:
    "Everything UI/UX, without the rabbit hole. A practical design companion for UI/UX and product designers, especially junior and solo designers: guidance, checks and tools, with official guidance linked to its source.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Header />
        <RecentTracker />
        <main id="main" className="flex-1 pb-24">
          {children}
        </main>
        <footer className="border-t border-line">
          {/* Label meanings are also in hover titles; this copy is for touch and keyboard. */}
          <div className="page pt-8">
            <div className="max-w-read">
              <AuthorityLegend />
            </div>
          </div>
          <div className="page flex flex-col gap-2 py-8 text-sm text-ink-2 md:flex-row md:justify-between">
            <p>
              Guidance from standards and design systems links to its source. “Why it matters” and “What to do” are Shortcut’s reading, not the source’s words.
            </p>
            <p className="flex flex-wrap gap-x-4 gap-y-1 md:justify-end">
              <Link
                href="/about"
                className="inline-flex min-h-11 items-center font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink md:min-h-0"
              >
                About Shortcut and how content is checked
              </Link>
              <span className="inline-flex min-h-11 items-center md:min-h-0">An independent design reference project.</span>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
