"use client";

import Link from "next/link";
import { stages } from "@/data/solo-stages";
import { useHydrated, useStore } from "@/hooks/useStore";
import { nextStage, progressOf, projectItems, projectsStore } from "@/lib/projects";
import { buttonClass } from "../ui/Button";

/** On Home: the reader's current project and what is next, or an invitation to start one. */
export function SoloKitTeaser() {
  const hydrated = useHydrated();
  const state = useStore(projectsStore);
  const project = hydrated ? (state.projects.find((p) => p.id === state.activeId) ?? null) : null;

  if (!project) {
    return (
      <div className="pt-3">
        <p className="max-w-read text-ink-2">
          A checklist that follows a project from discovery to post-launch, adjusted to the kind of project. It tells you what to do next, and what you might have overlooked. Saved in your browser; no account.
        </p>
        <ol className="mt-3 flex flex-wrap gap-x-2 gap-y-1 text-sm text-ink-2">
          {stages.map((stage, i) => (
            <li key={stage.id}>
              {i > 0 && <span aria-hidden className="mr-2 text-ink-3">→</span>}
              {stage.title}
            </li>
          ))}
        </ol>
        <Link href="/solo-designer" className={buttonClass("primary", "md", "mt-4")}>
          Start a project
        </Link>
      </div>
    );
  }

  const items = projectItems(project);
  const progress = progressOf(items);
  const next = stages.find((s) => s.id === nextStage(items));
  return (
    <div className="pt-3">
      <p className="text-sm text-ink-3">Your current project</p>
      <p className="font-display text-xl font-semibold tracking-tight">{project.name}</p>
      <div className="mt-2 flex items-center gap-3">
        <progress value={progress.percent} max={100} aria-label={`${project.name} progress`} className="h-2 flex-1 overflow-hidden rounded-full [&::-moz-progress-bar]:bg-ok [&::-webkit-progress-bar]:bg-wash [&::-webkit-progress-value]:bg-ok" />
        <span className="text-sm tabular-nums text-ink-2">
          {progress.done}/{progress.total}
        </span>
      </div>
      <p className="mt-2 text-ink-2">{next ? `Next: ${next.title}. ${next.purpose}` : "Every counted task is done."}</p>
      <Link href={next ? `/solo-designer#stage-${next.id}` : "/solo-designer"} className={buttonClass("primary", "md", "mt-4")}>
        Continue {project.name.length > 28 ? "project" : project.name}
      </Link>
    </div>
  );
}
