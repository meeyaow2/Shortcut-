import type { Metadata } from "next";
import { Geist_Mono, Instrument_Sans, Newsreader } from "next/font/google";
import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark";
import { Header } from "@/components/layout/Header";
import { workspace } from "@/components/layout/nav";
import { RecentTracker } from "@/components/personal/RecentTracker";
import { AuthorityLegend } from "@/components/source/Source";
import "./globals.css";

// All three faces are under the SIL Open Font License and are self-hosted by next/font at build time.
const display = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-display-face", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono-face", display: "swap" });

const footerColumns = [
  { label: "Workspace", links: workspace.links },
  {
    label: "Library",
    links: [
      { href: "/cheat-sheets", label: "Cheat Sheets" },
      { href: "/patterns", label: "Pattern Decision Library" },
      { href: "/checks", label: "Design Checks" },
      { href: "/systems", label: "Design System Library" },
      { href: "/library", label: "Everything in the library" },
    ],
  },
  {
    label: "Shortcut",
    links: [
      { href: "/updates", label: "Updates" },
      { href: "/ask", label: "Ask UX" },
      { href: "/saved", label: "Saved" },
      { href: "/about", label: "About Shortcut and how content is checked" },
    ],
  },
];

export const metadata: Metadata = {
  title: { default: "Shortcut: Everything UI/UX, without the rabbit hole", template: "%s | Shortcut" },
  description: "Everything UI/UX, without the rabbit hole. A practical design companion for UI/UX and product designers, especially junior and solo designers: guidance, checks and tools, with official guidance linked to its source.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Header logo={<Wordmark />} />
        <RecentTracker />
        <main id="main" className="flex-1 pb-24">
          {children}
        </main>
        <footer className="border-t border-line">
          <div className="page grid gap-8 pb-6 pt-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,1fr))]">
            <div className="sm:col-span-2 lg:col-span-1">
              <Wordmark size="lg" />
              <p className="mt-3 max-w-[22rem] text-sm text-ink-2">Practical UI/UX guidance, linked to its sources. No account, no tracking.</p>
            </div>
            {footerColumns.map((column) => (
              <nav key={column.label} aria-label={`${column.label} links`}>
                <p className="kicker mb-2">{column.label}</p>
                <ul className="space-y-0.5 text-[0.9375rem]">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="inline-flex min-h-9 items-center text-ink-2 underline-offset-4 hover:text-ink hover:underline">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          {/* Label meanings are also in hover titles; this copy is for touch and keyboard. */}
          <div className="page">
            <div className="max-w-read border-t border-line pt-6">
              <AuthorityLegend />
            </div>
          </div>
          <div className="page flex flex-col gap-2 py-8 text-sm text-ink-3 md:flex-row md:justify-between">
            <p className="max-w-read">
              Guidance from standards and design systems links to its source. “Why it matters” and “What to do” are
              Shortcut’s reading, not the source’s words.
            </p>
            <p className="inline-flex items-center">An independent design reference project.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
