import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { designTools } from "@/data/tools";

export const metadata: Metadata = {
  title: "Design Tools",
  description:
    "Ten working tools for everyday design decisions: contrast, type and spacing scales, touch targets, responsive layouts, states, writing, tokens, heuristics and handoff.",
};

export default function ToolsPage() {
  return (
    <div className="page">
      <PageHeader
        area="tools"
        variant="panel"
        trail={[]}
        title="Design Tools"
        lede="Ten small tools for decisions you make every week. They run entirely in your browser: nothing you type is sent anywhere, and the worksheets are saved only on this device."
      />
      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {designTools.map((t) => (
          <li key={t.slug}>
            <Link
              href={`/tools/${t.slug}`}
              className="group flex h-full gap-4 rounded-md border border-line p-4 hover:border-ink"
            >
              <span
                aria-hidden
                className="grid size-9 shrink-0 place-items-center rounded-sm bg-wash font-mono text-sm font-semibold text-ink-2"
              >
                {t.letter}
              </span>
              <span>
                <span className="block text-lg font-semibold group-hover:text-accent group-hover:underline group-hover:underline-offset-4">
                  {t.title}
                </span>
                <span className="mt-1 block text-ink-2">{t.summary}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-8 max-w-read text-sm text-ink-2">
        Looking for a checklist rather than a tool? The{" "}
        <Link
          href="/review"
          className="font-medium text-accent underline underline-offset-4"
        >
          Design Review
        </Link>{" "}
        workspace has seven review modes, and{" "}
        <Link
          href="/templates"
          className="font-medium text-accent underline underline-offset-4"
        >
          Templates
        </Link>{" "}
        has editable documents.
      </p>
    </div>
  );
}
