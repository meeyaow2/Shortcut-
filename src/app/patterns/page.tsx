import type { Metadata } from "next";
import Link from "next/link";
import { PatternIndex } from "@/components/patterns/PatternIndex";
import { PageHeader } from "@/components/ui/PageHeader";
import { patterns } from "@/data/patterns";

export const metadata: Metadata = {
  title: "Pattern Decision Library",
  description:
    "Side-by-side comparisons of interface patterns that solve the same problem, with live examples, accessibility notes and sources.",
};

export default function PatternsPage() {
  const items = patterns.map((p) => ({
    id: p.id,
    title: p.title,
    question: p.question,
    category: p.category,
    level: p.level,
    options: p.options.map((o) => o.name),
  }));
  return (
    <div className="page">
      <PageHeader
        area="patterns"
        variant="panel"
        trail={[{ href: "/library", label: "Library" }]}
        title="Pattern Decision Library"
        lede="When two or three patterns could do the job, this is where you decide. Each comparison has a live example, when to use each option, accessibility and mobile notes, and how design systems handle it."
      >
        <p className="mt-3 max-w-read text-sm text-ink-2">
          Shortcut editorial guidance, grounded in the linked design systems and
          research. No pattern is better in general: the comparisons say what
          usually decides it, so you can explain your choice. For
          finished-screen checks, see{" "}
          <Link
            href="/checks"
            className="font-medium text-accent underline underline-offset-4"
          >
            Design Checks
          </Link>
          .
        </p>
      </PageHeader>
      <div className="pt-8">
        <PatternIndex items={items} />
      </div>
    </div>
  );
}
