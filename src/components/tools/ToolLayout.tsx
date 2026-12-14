import Link from "next/link";
import type { ReactNode } from "react";
import { designTools, getDesignTool } from "@/data/tools";
import { PageHeader } from "../ui/primitives";

/** Shared frame for every design tool: header, the tool, its limits and the other tools. */
export function ToolLayout({ slug, children, after }: { slug: string; children: ReactNode; after?: ReactNode }) {
  const tool = getDesignTool(slug)!;
  const index = designTools.findIndex((t) => t.slug === slug);
  return (
    <div className="page">
      <PageHeader
        trail={[{ href: "/tools", label: "Design Tools" }]}
        title={tool.title}
        lede={tool.summary}
        tone="violet"
        fact={{ value: String(index + 1).padStart(2, "0"), label: `of ${designTools.length} tools` }}
      />
      <div className="pt-8">{children}</div>
      <div className="mt-12 grid gap-8 border-t border-line pt-6 md:grid-cols-2">
        <div>
          <h2 className="text-lg font-semibold">What this tool does not do</h2>
          <p className="mt-1 max-w-read text-ink-2">{tool.limits} Everything runs in your browser; nothing you type is sent anywhere.</p>
          {after}
        </div>
        <nav aria-label="Other design tools">
          <h2 className="text-lg font-semibold">Other tools</h2>
          <ul className="mt-1 grid gap-x-4 sm:grid-cols-2">
            {designTools
              .filter((t) => t.slug !== slug)
              .map((t) => (
                <li key={t.slug}>
                  <Link href={`/tools/${t.slug}`} className="group inline-flex min-h-10 items-center gap-1.5 text-ink-2 hover:text-accent">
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
