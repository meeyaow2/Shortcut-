import { asArray, asRecord, asString, createStore, newId } from "./local.ts";
import { isOptional, projectTypes, stages, tasksFor, type ProjectType, type StageId } from "../data/solo-stages.ts";

/**
 * Solo Designer Kit projects: the reader's own checklists, saved in this
 * browser. Logic only; the UI is in components/solo.
 */

export type TaskStatus = "done" | "na";

export interface CustomTask {
  id: string;
  stage: StageId;
  title: string;
}

export interface Project {
  id: string;
  name: string;
  type: ProjectType;
  createdAt: string;
  updatedAt: string;
  /** Task id -> status. Missing means not done yet. */
  status: Record<string, TaskStatus>;
  /** Notes against individual tasks. */
  taskNotes: Record<string, string>;
  custom: CustomTask[];
  notes: string;
}

export interface ProjectsState {
  projects: Project[];
  activeId: string | null;
}

const TYPES = projectTypes.map((t) => t.id);
const STAGES = stages.map((s) => s.id);

function asProject(raw: unknown): Project | null {
  const r = asRecord(raw);
  const id = asString(r.id);
  if (!id) return null;
  const status: Record<string, TaskStatus> = {};
  for (const [key, value] of Object.entries(asRecord(r.status))) if (value === "done" || value === "na") status[key] = value;
  const taskNotes: Record<string, string> = {};
  for (const [key, value] of Object.entries(asRecord(r.taskNotes))) if (typeof value === "string") taskNotes[key] = value;
  return {
    id,
    name: asString(r.name, "Untitled project").slice(0, 120) || "Untitled project",
    type: TYPES.includes(r.type as ProjectType) ? (r.type as ProjectType) : "custom",
    createdAt: asString(r.createdAt),
    updatedAt: asString(r.updatedAt),
    status,
    taskNotes,
    custom: asArray(r.custom, (c) => {
      const t = asRecord(c);
      const stage = t.stage as StageId;
      return asString(t.id) && asString(t.title) && STAGES.includes(stage) ? { id: asString(t.id), stage, title: asString(t.title).slice(0, 300) } : null;
    }),
    notes: asString(r.notes).slice(0, 20000),
  };
}

export function sanitizeProjects(raw: unknown): ProjectsState {
  const r = asRecord(raw);
  const projects = asArray(r.projects, asProject);
  const activeId = typeof r.activeId === "string" && projects.some((p) => p.id === r.activeId) ? r.activeId : (projects[0]?.id ?? null);
  return { projects, activeId };
}

export const projectsStore = createStore<ProjectsState>("shortcut.projects.v1", { projects: [], activeId: null }, sanitizeProjects);

export function createProject(name: string, type: ProjectType, now = new Date()): Project {
  const at = now.toISOString();
  return { id: newId("project"), name: name.trim() || "Untitled project", type, createdAt: at, updatedAt: at, status: {}, taskNotes: {}, custom: [], notes: "" };
}

/** Applies a change to one project and stamps it as updated. */
export function updateProject(state: ProjectsState, id: string, change: (project: Project) => Project, now = new Date()): ProjectsState {
  return {
    ...state,
    projects: state.projects.map((p) => (p.id === id ? { ...change(p), updatedAt: now.toISOString() } : p)),
  };
}

/** Sets a task to done or not applicable, or clears it with null. */
export function setStatus(project: Project, taskId: string, status: TaskStatus | null): Project {
  const next = { ...project.status };
  if (status) next[taskId] = status;
  else delete next[taskId];
  return { ...project, status: next };
}

export function duplicateProject(project: Project, now = new Date()): Project {
  const at = now.toISOString();
  return {
    ...structuredClone(project),
    id: newId("project"),
    name: `${project.name} (copy)`.slice(0, 120),
    createdAt: at,
    updatedAt: at,
  };
}

/** Clears progress and task notes, keeping the name, type, custom tasks and project notes. */
export function resetProject(project: Project): Project {
  return { ...project, status: {}, taskNotes: {} };
}

export interface ChecklistItem {
  id: string;
  stage: StageId;
  title: string;
  custom: boolean;
  optional: boolean;
  status: TaskStatus | null;
  note: string;
}

/** Every task in a project, built-in and custom, with its state. */
export function projectItems(project: Project): ChecklistItem[] {
  const builtIn = tasksFor(project.type).map((task) => ({
    id: task.id,
    stage: task.stage,
    title: task.title,
    custom: false,
    optional: isOptional(task, project.type),
    status: project.status[task.id] ?? null,
    note: project.taskNotes[task.id] ?? "",
  }));
  const custom = project.custom.map((task) => ({
    id: task.id,
    stage: task.stage,
    title: task.title,
    custom: true,
    optional: false,
    status: project.status[task.id] ?? null,
    note: project.taskNotes[task.id] ?? "",
  }));
  // Custom tasks sit at the end of their own stage.
  return stages.flatMap((stage) => [...builtIn.filter((t) => t.stage === stage.id), ...custom.filter((t) => t.stage === stage.id)]);
}

export interface Progress {
  done: number;
  /** Tasks that count: everything not marked N/A, minus optional tasks that are not done. */
  total: number;
  na: number;
  percent: number;
}

export function progressOf(items: ChecklistItem[]): Progress {
  const done = items.filter((i) => i.status === "done").length;
  const na = items.filter((i) => i.status === "na").length;
  const total = items.filter((i) => i.status !== "na" && (!i.optional || i.status === "done")).length;
  return { done, total, na, percent: total === 0 ? 0 : Math.round((done / total) * 100) };
}

export function stageProgress(items: ChecklistItem[], stage: StageId): Progress {
  return progressOf(items.filter((i) => i.stage === stage));
}

/** The first stage with work left, for "what to do next". */
export function nextStage(items: ChecklistItem[]): StageId | null {
  for (const stage of stages) {
    const p = stageProgress(items, stage.id);
    if (p.done < p.total) return stage.id;
  }
  return null;
}

/** A Markdown checklist of the project, for pasting into Notion, Jira, GitHub or a doc. */
export function projectToMarkdown(project: Project): string {
  const items = projectItems(project);
  const type = projectTypes.find((t) => t.id === project.type)?.label ?? project.type;
  const overall = progressOf(items);
  const lines = [`# ${project.name}`, "", `Project type: ${type}`, `Progress: ${overall.done} of ${overall.total} tasks done${overall.na ? `, ${overall.na} not applicable` : ""}`, ""];
  for (const stage of stages) {
    const list = items.filter((i) => i.stage === stage.id);
    if (list.length === 0) continue;
    lines.push(`## ${stage.title}`, "");
    for (const item of list) {
      const box = item.status === "done" ? "[x]" : "[ ]";
      const tags = [item.status === "na" ? "not applicable" : "", item.optional ? "optional" : "", item.custom ? "custom" : ""].filter(Boolean);
      lines.push(`- ${box} ${item.title}${tags.length ? ` _(${tags.join(", ")})_` : ""}`);
      if (item.note.trim()) lines.push(`  - Note: ${item.note.trim().replace(/\n+/g, " ")}`);
    }
    lines.push("");
  }
  if (project.notes.trim()) lines.push("## Project notes", "", project.notes.trim(), "");
  lines.push(`_Exported from the Shortcut Solo Designer Kit on ${new Date().toISOString().slice(0, 10)}._`);
  return lines.join("\n");
}

/** The same checklist without Markdown syntax, for tools that show it literally. */
export function projectToPlainText(project: Project): string {
  return projectToMarkdown(project)
    .replace(/^# (.*)$/gm, (_, t: string) => `${t.toUpperCase()}`)
    .replace(/^## (.*)$/gm, (_, t: string) => `${t}\n${"-".repeat(t.length)}`)
    .replace(/^- \[x\] /gm, "[done] ")
    .replace(/^- \[ \] /gm, "[    ] ")
    .replace(/^ {2}- /gm, "       ")
    .replace(/_([^_]+)_/g, "$1");
}
