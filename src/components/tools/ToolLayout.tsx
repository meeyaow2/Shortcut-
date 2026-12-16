import Link from "next/link";
import type { ReactNode } from "react";
import { designTools, getDesignTool } from "@/data/tools";
import { PageHeader } from "../ui/PageHeader";

/** Shared frame for every design tool: header, the tool, its limits and the other tools. */
export function ToolLayout({ slug, children, after }: { slug: string; children: ReactNode; after?: ReactNode }) {
  const tool = getDesignTool(slug)!;
  return (
    <div className="page">
      <PageHeader variant="desk" kind="Tool" trail={[{ href: "/tools", label: "Design Tools" }]} title={tool.title} lede={tool.summary} />
      {/* The tool sits in a window, the way it would on a designer's screen. */}
      <section aria-label={tool.title} className="tool-window tone-violet mt-6">
        <div aria-hidden className="tool-bar mono">
          <span className="tool-key">{tool.letter}</span>
          <span className="truncate">tools / {slug}</span>
          <span className="ml-auto hidden sm:inline">runs in your browser · nothing sent</span>
        </div>
        <div className="tool-body">{children}</div>
      </section>
      <div className="mt-12 grid gap-8 border-t border-line pt-6 md:grid-cols-2">
        <div>
          <h2 className="text-lg font-semibold">What this tool does not do</h2>
          <p className="mt-1 max-w-read text-ink-2">{tool.limits} Everything runs in your browser; nothing you type is sent anywhere.</p>
          {after}
        </div>
        <nav aria-label="Other design tools">
          <h2 className="text-lg font-semibold">Other tools</h2>
          <ul className="tone-violet mt-1 grid gap-x-4 sm:grid-cols-2">
            {designTools
              .filter((t) => t.slug !== slug)
              .map((t) => (
                <li key={t.slug}>
                  <Link href={`/tools/${t.slug}`} className="group inline-flex min-h-10 items-center gap-2.5 text-ink-2 hover:text-accent">
                    <span aria-hidden className="tool-key">
                      {t.letter}
                    </span>
                    {t.title}
                    <span aria-hidden className="nudge text-ink-3">
                      →
                    </span>
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
