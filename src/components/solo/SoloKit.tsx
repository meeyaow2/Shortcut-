"use client";

import { ChevronDown, CopyPlus, Pencil, Plus, RotateCcw, Trash2 } from "lucide-react";
import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { projectTypes, stages, stageTasks, type ProjectType, type StageId } from "@/data/solo-stages";
import { useHydrated, useStore } from "@/hooks/useStore";
import { newId } from "@/lib/local";
import { slugify } from "@/lib/download";
import {
  createProject,
  duplicateProject,
  nextStage,
  progressOf,
  projectItems,
  projectToMarkdown,
  projectToPlainText,
  projectsStore,
  resetProject,
  setStatus,
  stageProgress,
  updateProject,
  type ChecklistItem,
  type Project,
} from "@/lib/projects";
import { buttonClass } from "../ui/Button";
import { CopyButton, DownloadButton } from "../ui/CopyButton";

const taskInfo = new Map(stageTasks.map((t) => [t.id, t]));

function ProgressBar({ percent, label }: { percent: number; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <progress value={percent} max={100} aria-label={label} className="h-2 w-full flex-1 overflow-hidden rounded-full [&::-moz-progress-bar]:bg-ok [&::-webkit-progress-bar]:bg-wash [&::-webkit-progress-value]:bg-ok" />
      <span className="w-10 text-right text-sm tabular-nums text-ink-2">{percent}%</span>
    </div>
  );
}

function NewProjectForm({ onCreated, onCancel, first }: { onCreated: () => void; onCancel?: () => void; first?: boolean }) {
  const [name, setName] = useState("");
  const [type, setType] = useState<ProjectType>("new-product");
  const nameId = useId();

  function submit(event: FormEvent) {
    event.preventDefault();
    const project = createProject(name, type);
    projectsStore.set((state) => ({ projects: [project, ...state.projects], activeId: project.id }));
    onCreated();
  }

  return (
    <form onSubmit={submit} className="rounded-md border border-line-strong p-4 md:p-6">
      <h2 className="text-xl font-semibold">{first ? "Start your first project" : "New project"}</h2>
      <p className="mt-1 max-w-read text-ink-2">The project type decides which tasks are suggested. You can change it later, and mark any task as not applicable.</p>
      <div className="mt-4 max-w-md">
        <label htmlFor={nameId} className="block font-medium">
          Project name
        </label>
        <input
          id={nameId}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="For example, Claims form redesign"
          className="mt-1 h-11 w-full rounded-sm border border-line-strong px-3 focus:border-ink"
          autoComplete="off"
          maxLength={120}
        />
      </div>
      <fieldset className="mt-5">
        <legend className="font-medium">Project type</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {projectTypes.map((t) => (
            <label key={t.id} className={`flex cursor-pointer gap-3 rounded-sm border p-3 ${type === t.id ? "border-ink bg-wash" : "border-line hover:border-line-strong"}`}>
              <input type="radio" name="project-type" value={t.id} checked={type === t.id} onChange={() => setType(t.id)} className="mt-1 size-4 accent-ink" />
              <span>
                <span className="block font-medium">{t.label}</span>
                <span className="block text-sm text-ink-2">{t.hint}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-5 flex flex-wrap gap-2">
        <button type="submit" className={buttonClass("primary")}>
          <Plus aria-hidden className="size-4" />
          Create project
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className={buttonClass("ghost")}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

function TaskRow({ item, project }: { item: ChecklistItem; project: Project }) {
  const info = taskInfo.get(item.id);
  const [noteOpen, setNoteOpen] = useState(item.note.length > 0);
  const checkId = useId();
  const change = (fn: (p: Project) => Project) => projectsStore.set((s) => updateProject(s, project.id, fn));
  const na = item.status === "na";

  return (
    <li className={`py-3 ${na ? "opacity-70" : ""}`}>
      <div className="flex items-start gap-3">
        <input
          id={checkId}
          type="checkbox"
          checked={item.status === "done"}
          disabled={na}
          onChange={(e) => change((p) => setStatus(p, item.id, e.target.checked ? "done" : null))}
          className="mt-1 size-5 shrink-0 accent-ok"
        />
        <div className="min-w-0 flex-1">
          <label htmlFor={checkId} className={`font-medium ${item.status === "done" ? "text-ink-2 line-through decoration-ink-3" : ""} ${na ? "text-ink-3" : ""}`}>
            {item.title}
          </label>
          <span className="ml-2 text-sm text-ink-3">
            {[item.optional && "Optional", item.custom && "Your task", na && "Not applicable"].filter(Boolean).join(" · ")}
          </span>
          {info && (
            <details className="group mt-1">
              <summary className="inline-flex min-h-8 cursor-pointer list-none items-center gap-1 text-sm text-ink-2 hover:text-ink [&::-webkit-details-marker]:hidden">
                <ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" />
                Why this matters
              </summary>
              <p className="mt-1 max-w-read text-[0.9375rem] text-ink-2">{info.why}</p>
            </details>
          )}
          <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            {info?.link && (
              <Link href={info.link.href} className="inline-flex min-h-8 items-center font-medium text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent">
                {info.link.label}
              </Link>
            )}
            <button type="button" onClick={() => change((p) => setStatus(p, item.id, na ? null : "na"))} className="min-h-8 text-ink-2 underline underline-offset-4 hover:text-ink">
              {na ? "Mark as applicable" : "Not applicable"}
            </button>
            <button type="button" aria-expanded={noteOpen} onClick={() => setNoteOpen((o) => !o)} className="min-h-8 text-ink-2 underline underline-offset-4 hover:text-ink">
              {item.note ? "Note" : "Add note"}
            </button>
            {item.custom && (
              <button
                type="button"
                onClick={() =>
                  change((p) => {
                    const status = { ...p.status };
                    delete status[item.id];
                    return { ...p, status, custom: p.custom.filter((c) => c.id !== item.id) };
                  })
                }
                className="min-h-8 text-ink-2 underline underline-offset-4 hover:text-warn"
              >
                Delete task
              </button>
            )}
          </div>
          {noteOpen && (
            <textarea
              aria-label={`Note for: ${item.title}`}
              value={item.note}
              onChange={(e) => change((p) => ({ ...p, taskNotes: { ...p.taskNotes, [item.id]: e.target.value } }))}
              rows={2}
              className="mt-2 w-full max-w-read rounded-sm border border-line-strong p-2 text-[0.9375rem] focus:border-ink"
            />
          )}
        </div>
      </div>
    </li>
  );
}

function AddTask({ project, stage }: { project: Project; stage: StageId }) {
  const [title, setTitle] = useState("");
  const id = useId();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const text = title.trim();
        if (!text) return;
        projectsStore.set((s) => updateProject(s, project.id, (p) => ({ ...p, custom: [...p.custom, { id: newId("task"), stage, title: text }] })));
        setTitle("");
      }}
      className="mt-2 flex flex-wrap items-end gap-2 border-t border-line pt-3"
    >
      <div className="min-w-0 flex-1">
        <label htmlFor={id} className="text-sm font-medium text-ink-2">
          Add your own task to this stage
        </label>
        <input id={id} value={title} onChange={(e) => setTitle(e.target.value)} maxLength={300} className="mt-1 h-11 w-full rounded-sm border border-line-strong px-3 focus:border-ink md:h-9" />
      </div>
      <button type="submit" className={buttonClass("secondary", "sm")}>
        <Plus aria-hidden className="size-4" />
        Add task
      </button>
    </form>
  );
}

function ProjectToolbar({ project }: { project: Project }) {
  const [renaming, setRenaming] = useState(false);
  const [name, setName] = useState(project.name);
  const nameId = useId();
  const typeId = useId();

  return (
    <div className="space-y-4">
      {renaming ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            projectsStore.set((s) => updateProject(s, project.id, (p) => ({ ...p, name: name.trim() || p.name })));
            setRenaming(false);
          }}
          className="flex flex-wrap items-end gap-2"
        >
          <div>
            <label htmlFor={nameId} className="block text-sm font-medium">
              Project name
            </label>
            <input id={nameId} autoFocus value={name} maxLength={120} onChange={(e) => setName(e.target.value)} className="mt-1 h-11 w-72 max-w-full rounded-sm border border-line-strong px-3 focus:border-ink" />
          </div>
          <button type="submit" className={buttonClass("primary")}>
            Save name
          </button>
          <button type="button" onClick={() => setRenaming(false)} className={buttonClass("ghost")}>
            Cancel
          </button>
        </form>
      ) : null}
      <div className="flex flex-wrap items-end gap-x-4 gap-y-3">
        <div>
          <label htmlFor={typeId} className="block text-sm font-medium">
            Project type
          </label>
          <select
            id={typeId}
            value={project.type}
            onChange={(e) => projectsStore.set((s) => updateProject(s, project.id, (p) => ({ ...p, type: e.target.value as ProjectType })))}
            className="mt-1 h-11 rounded-sm border border-line-strong bg-paper px-2 md:h-9"
          >
            {projectTypes.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button type="button" onClick={() => { setName(project.name); setRenaming(true); }} className={buttonClass("secondary", "sm")}>
            <Pencil aria-hidden className="size-4" />
            Rename
          </button>
          <button
            type="button"
            onClick={() => {
              const copy = duplicateProject(project);
              projectsStore.set((s) => ({ projects: [copy, ...s.projects], activeId: copy.id }));
            }}
            className={buttonClass("secondary", "sm")}
          >
            <CopyPlus aria-hidden className="size-4" />
            Duplicate
          </button>
          <button
            type="button"
            onClick={() => window.confirm(`Clear every ticked task and task note in “${project.name}”? Custom tasks and project notes stay.`) && projectsStore.set((s) => updateProject(s, project.id, resetProject))}
            className={buttonClass("secondary", "sm")}
          >
            <RotateCcw aria-hidden className="size-4" />
            Reset progress
          </button>
          <button
            type="button"
            onClick={() => {
              if (!window.confirm(`Delete “${project.name}”? This cannot be undone.`)) return;
              projectsStore.set((s) => {
                const projects = s.projects.filter((p) => p.id !== project.id);
                return { projects, activeId: projects[0]?.id ?? null };
              });
            }}
            className={buttonClass("ghost", "sm", "text-warn hover:text-warn")}
          >
            <Trash2 aria-hidden className="size-4" />
            Delete
          </button>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        <CopyButton text={() => projectToMarkdown(project)} label="Copy as Markdown" />
        <CopyButton text={() => projectToPlainText(project)} label="Copy as plain text" />
        <DownloadButton filename={() => `${slugify(project.name)}-checklist.md`} text={() => projectToMarkdown(project)} />
      </div>
    </div>
  );
}

export function SoloKit() {
  const hydrated = useHydrated();
  const state = useStore(projectsStore);
  const [creating, setCreating] = useState(false);
  const selectId = useId();

  if (!hydrated) return <p className="py-10 text-ink-2">Loading your projects…</p>;

  const project = state.projects.find((p) => p.id === state.activeId) ?? null;

  if (!project || creating) {
    return <NewProjectForm first={!project} onCreated={() => setCreating(false)} onCancel={project ? () => setCreating(false) : undefined} />;
  }

  const items = projectItems(project);
  const overall = progressOf(items);
  const next = nextStage(items);
  const nextTitle = stages.find((s) => s.id === next)?.title;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
        <div>
          <label htmlFor={selectId} className="block text-sm font-medium text-ink-2">
            Project
          </label>
          <select
            id={selectId}
            value={project.id}
            onChange={(e) => projectsStore.set((s) => ({ ...s, activeId: e.target.value }))}
            className="mt-1 h-11 max-w-[min(100%,24rem)] rounded-sm border border-line-strong bg-paper px-2 font-display text-lg font-semibold"
          >
            {state.projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
        <button type="button" onClick={() => setCreating(true)} className={buttonClass("secondary")}>
          <Plus aria-hidden className="size-4" />
          New project
        </button>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0">
          <div className="rounded-md bg-wash p-4">
            <p className="font-medium">
              {overall.done} of {overall.total} tasks done
              {overall.na > 0 && <span className="font-normal text-ink-2"> · {overall.na} not applicable</span>}
            </p>
            <div className="mt-2">
              <ProgressBar percent={overall.percent} label={`${project.name}: overall progress`} />
            </div>
            <p className="mt-2 text-[0.9375rem] text-ink-2">
              {next ? (
                <>
                  Next: <a href={`#stage-${next}`} className="font-medium text-ink underline underline-offset-4">{nextTitle}</a>. {stages.find((s) => s.id === next)?.purpose}
                </>
              ) : (
                "Every counted task is done or marked not applicable."
              )}
            </p>
          </div>

          <ol className="mt-4 space-y-2">
            {stages.map((stage, index) => {
              const list = items.filter((i) => i.stage === stage.id);
              const p = stageProgress(items, stage.id);
              return (
                <li key={stage.id} id={`stage-${stage.id}`} className="anchor-target rounded-md border border-line">
                  <details open={stage.id === next} className="group">
                    <summary className="flex cursor-pointer list-none items-center gap-3 p-4 [&::-webkit-details-marker]:hidden">
                      <span className="text-sm font-semibold tabular-nums text-ink-3">{String(index + 1).padStart(2, "0")}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-lg font-semibold tracking-tight">{stage.title}</span>
                        <span className="block text-sm text-ink-2">
                          {p.done} of {p.total} done{p.total > 0 && p.done === p.total ? " · complete" : ""}
                        </span>
                      </span>
                      <span className="hidden w-32 sm:block">
                        <ProgressBar percent={p.percent} label={`${stage.title} progress`} />
                      </span>
                      <ChevronDown aria-hidden className="size-5 shrink-0 text-ink-3 transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="border-t border-line px-4 pb-4">
                      <p className="pt-3 text-[0.9375rem] text-ink-2">{stage.purpose}</p>
                      <ul className="divide-y divide-line">
                        {list.map((item) => (
                          <TaskRow key={item.id} item={item} project={project} />
                        ))}
                      </ul>
                      <AddTask project={project} stage={stage.id} />
                    </div>
                  </details>
                </li>
              );
            })}
          </ol>
        </div>

        <aside className="space-y-6">
          <section aria-labelledby="manage">
            <h2 id="manage" className="mb-3 text-lg font-semibold">
              Manage this project
            </h2>
            <ProjectToolbar key={project.id} project={project} />
          </section>
          <section aria-labelledby="notes">
            <h2 id="notes" className="text-lg font-semibold">
              Project notes
            </h2>
            <p className="text-sm text-ink-2">Decisions, links, people to ask. Saved as you type.</p>
            <textarea
              aria-labelledby="notes"
              value={project.notes}
              onChange={(e) => projectsStore.set((s) => updateProject(s, project.id, (p) => ({ ...p, notes: e.target.value })))}
              rows={8}
              className="mt-2 w-full rounded-sm border border-line-strong p-2 text-[0.9375rem] focus:border-ink"
            />
          </section>
          <p className="rounded-md border border-line p-3 text-sm text-ink-2">
            Projects are saved in this browser only. To keep them or move them to another device,{" "}
            <Link href="/saved#your-data" className="font-medium text-accent underline underline-offset-4">
              download a backup
            </Link>
            .
          </p>
        </aside>
      </div>
    </div>
  );
}
