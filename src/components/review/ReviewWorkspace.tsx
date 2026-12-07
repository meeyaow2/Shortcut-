"use client";

import { Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { getReviewMode, reviewModes, type ReviewModeId } from "@/data/review-modes";
import { useHydrated, useStore } from "@/hooks/useStore";
import { slugify } from "@/lib/download";
import { createReview, itemState, reviewToMarkdown, reviewsStore, severityLabels, severityOrder, statusLabels, summarise, updateItem, type ItemStatus, type Review, type Severity } from "@/lib/review";
import { buttonClass } from "../ui/Button";
import { CopyButton, DownloadButton } from "../ui/CopyButton";

const statusStyles: Record<ItemStatus, string> = {
  pass: "border-ok bg-ok-wash text-ok",
  improve: "border-warn bg-warn-wash text-warn",
  "not-reviewed": "border-ink bg-wash text-ink",
  na: "border-ink-3 bg-wash text-ink-2",
};

function NewReviewForm({ onCreated, onCancel, initialMode }: { onCreated: () => void; onCancel?: () => void; initialMode?: ReviewModeId }) {
  const [name, setName] = useState("");
  const [mode, setMode] = useState<ReviewModeId>(initialMode ?? "quick");
  const id = useId();

  function submit(e: FormEvent) {
    e.preventDefault();
    const review = createReview(name, mode);
    reviewsStore.set((s) => ({ reviews: [review, ...s.reviews], activeId: review.id }));
    onCreated();
  }

  return (
    <form onSubmit={submit} className="rounded-md border border-line-strong p-4 md:p-6">
      <h2 className="text-xl font-semibold">Start a review</h2>
      <div className="mt-4 max-w-md">
        <label htmlFor={id} className="block font-medium">What are you reviewing?</label>
        <input id={id} value={name} onChange={(e) => setName(e.target.value)} maxLength={120} autoComplete="off" placeholder="For example, Checkout flow v3" className="mt-1 h-11 w-full rounded-sm border border-line-strong px-3 focus:border-ink" />
      </div>
      <fieldset className="mt-5">
        <legend className="font-medium">Review mode</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {reviewModes.map((m) => (
            <label key={m.id} className={`flex cursor-pointer gap-3 rounded-sm border p-3 ${mode === m.id ? "border-ink bg-wash" : "border-line hover:border-line-strong"}`}>
              <input type="radio" name={id + "mode"} checked={mode === m.id} onChange={() => setMode(m.id)} className="mt-1 size-4 accent-ink" />
              <span>
                <span className="block font-medium">{m.title}</span>
                <span className="block text-sm text-ink-2">{m.when}. {m.items.length} items, about {m.minutes}.</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-5 flex flex-wrap gap-2">
        <button type="submit" className={buttonClass("primary")}><Plus aria-hidden className="size-4" />Start review</button>
        {onCancel && <button type="button" onClick={onCancel} className={buttonClass("ghost")}>Cancel</button>}
      </div>
    </form>
  );
}

function ItemRow({ review, itemId, text, how, link }: { review: Review; itemId: string; text: string; how?: string; link?: { href: string; label: string } }) {
  const state = itemState(review, itemId);
  const id = useId();
  const set = (change: Parameters<typeof updateItem>[2]) => reviewsStore.set((s) => ({ ...s, reviews: s.reviews.map((r) => (r.id === review.id ? updateItem(r, itemId, change) : r)) }));
  const [noteOpen, setNoteOpen] = useState(state.note.length > 0);

  return (
    <li className="py-4">
      <fieldset>
        <legend className="font-medium">{text}</legend>
        {how && <p className="mt-0.5 text-sm text-ink-2">{how}</p>}
        <div className="mt-2 flex flex-wrap gap-1.5">
          {(["pass", "improve", "not-reviewed", "na"] as ItemStatus[]).map((s) => (
            <label key={s} className={`flex min-h-10 cursor-pointer items-center rounded-sm border px-3 text-sm has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent ${state.status === s ? `${statusStyles[s]} font-semibold` : "border-line-strong text-ink-2 hover:border-ink"}`}>
              <input type="radio" name={id} value={s} checked={state.status === s} onChange={() => set({ status: s })} className="sr-only" />
              {statusLabels[s]}
            </label>
          ))}
        </div>
      </fieldset>
      {state.status === "improve" && (
        <div className="mt-3 max-w-md">
          <label htmlFor={id + "sev"} className="block text-sm font-medium">Severity</label>
          <select id={id + "sev"} value={state.severity ?? "medium"} onChange={(e) => set({ severity: e.target.value as Severity })} className="mt-1 h-10 w-full rounded-sm border border-line-strong px-2 text-sm focus:border-ink">
            {severityOrder.map((s) => <option key={s} value={s}>{severityLabels[s]}</option>)}
          </select>
        </div>
      )}
      <div className="mt-2 flex flex-wrap items-center gap-x-4">
        {!noteOpen && <button type="button" onClick={() => setNoteOpen(true)} className="min-h-10 text-sm font-medium text-accent underline underline-offset-4">Add a note</button>}
        {link && <Link href={link.href} className="inline-flex min-h-10 items-center text-sm text-ink-2 underline decoration-line-strong underline-offset-4 hover:text-accent">{link.label}</Link>}
      </div>
      {noteOpen && (
        <div className="mt-1">
          <label htmlFor={id + "note"} className="block text-sm font-medium">Note{state.status === "improve" ? ": what you saw and where" : ""}</label>
          <textarea id={id + "note"} rows={2} value={state.note} maxLength={4000} onChange={(e) => set({ note: e.target.value })} className="mt-1 w-full rounded-sm border border-line-strong px-3 py-2 text-[0.9375rem] focus:border-ink" />
        </div>
      )}
    </li>
  );
}

function Summary({ review }: { review: Review }) {
  const s = summarise(review);
  const id = useId();
  return (
    <section aria-labelledby={id} className="rounded-md border border-line-strong p-4">
      <h2 id={id} className="text-lg font-semibold">Summary</h2>
      <dl className="mt-2 grid grid-cols-2 gap-2 text-sm">
        {(["pass", "improve", "not-reviewed", "na"] as ItemStatus[]).map((k) => (
          <div key={k} className="rounded-sm bg-wash px-2.5 py-2">
            <dt className="text-ink-2">{statusLabels[k]}</dt>
            <dd className="text-xl font-semibold tabular-nums">{s.counts[k]}</dd>
          </div>
        ))}
      </dl>
      {s.improvements.length > 0 && (
        <div className="mt-4">
          <h3 className="text-sm font-semibold">To fix, most severe first</h3>
          <ol className="mt-1 space-y-1.5 text-sm">
            {s.improvements.map((imp) => (
              <li key={imp.id}><span className="font-semibold capitalize">{imp.severity}:</span> <span className="text-ink-2">{imp.text}</span></li>
            ))}
          </ol>
        </div>
      )}
      <p className="mt-4 text-sm text-ink-3">There is no score. Passing every item records your judgement; it does not prove the design is usable or accessible. Test with real people and tools as well.</p>
    </section>
  );
}

export function ReviewWorkspace() {
  const hydrated = useHydrated();
  const state = useStore(reviewsStore);
  const [creating, setCreating] = useState(false);
  const [filter, setFilter] = useState<"all" | "open">("all");
  const sumId = useId();
  const selectId = useId();

  if (!hydrated) return <div className="h-64 rounded-md border border-line bg-wash" aria-busy="true" />;
  const review = state.reviews.find((r) => r.id === state.activeId);
  if (!review || creating) return <NewReviewForm onCreated={() => setCreating(false)} onCancel={state.reviews.length ? () => setCreating(false) : undefined} />;

  const mode = getReviewMode(review.mode)!;
  const items = mode.items.filter((it) => filter === "all" || itemState(review, it.id).status === "not-reviewed" || itemState(review, it.id).status === "improve");
  const groups = [...new Set(items.map((it) => it.group))];

  function remove() {
    if (!review || !window.confirm(`Delete the review “${review.name}”? This cannot be undone.`)) return;
    reviewsStore.set((s) => {
      const reviews = s.reviews.filter((r) => r.id !== review.id);
      return { reviews, activeId: reviews[0]?.id ?? null };
    });
  }

  return (
    <div>
      <div className="flex flex-wrap items-end gap-3 border-b border-line pb-4">
        <div className="min-w-0 flex-1 basis-60">
          <label htmlFor={selectId} className="block text-sm font-medium">Review</label>
          <select id={selectId} value={review.id} onChange={(e) => reviewsStore.set((s) => ({ ...s, activeId: e.target.value }))} className="mt-1 h-11 w-full max-w-md rounded-sm border border-line-strong px-3 focus:border-ink">
            {state.reviews.map((r) => <option key={r.id} value={r.id}>{r.name} · {getReviewMode(r.mode)?.title}</option>)}
          </select>
        </div>
        <button type="button" onClick={() => setCreating(true)} className={buttonClass("secondary")}><Plus aria-hidden className="size-4" />New review</button>
        <button type="button" onClick={remove} className={buttonClass("ghost")}><Trash2 aria-hidden className="size-4" />Delete</button>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0">
          <h2 className="text-2xl font-semibold">{mode.title}</h2>
          <p className="mt-1 text-ink-2">{mode.when}. About {mode.minutes}.</p>
          <div className="mt-4 flex flex-wrap gap-1 rounded-sm border border-line-strong p-1" role="group" aria-label="Show">
            {(["all", "open"] as const).map((f) => (
              <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={`min-h-9 rounded-sm px-3 text-sm ${filter === f ? "bg-ink font-medium text-paper" : "text-ink-2 hover:bg-wash"}`}>{f === "all" ? "All items" : "Not reviewed or to fix"}</button>
            ))}
          </div>
          {groups.length === 0 && <p className="mt-6 rounded-md border border-dashed border-line-strong p-6 text-center text-ink-2">Every item has been reviewed and nothing needs fixing. <button type="button" onClick={() => setFilter("all")} className="font-medium text-accent underline underline-offset-4">Show all items</button></p>}
          {groups.map((g) => (
            <section key={g} aria-label={g} className="mt-6">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-ink-3">{g}</h3>
              <ul className="divide-y divide-line border-b border-line">
                {items.filter((it) => it.group === g).map((it) => <ItemRow key={it.id} review={review} itemId={it.id} text={it.text} how={it.how} link={it.link} />)}
              </ul>
            </section>
          ))}
        </div>
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <Summary review={review} />
          <div>
            <label htmlFor={sumId} className="block text-sm font-medium">Overall notes</label>
            <textarea id={sumId} rows={4} value={review.summary} maxLength={20000} onChange={(e) => reviewsStore.set((s) => ({ ...s, reviews: s.reviews.map((r) => (r.id === review.id ? { ...r, summary: e.target.value, updatedAt: new Date().toISOString() } : r)) }))} className="mt-1 w-full rounded-sm border border-line-strong px-3 py-2 text-[0.9375rem] focus:border-ink" />
          </div>
          <div className="flex flex-wrap gap-2">
            <CopyButton text={() => reviewToMarkdown(review)} label="Copy summary" />
            <DownloadButton filename={() => `${slugify(review.name)}-review.md`} text={() => reviewToMarkdown(review)} />
          </div>
          <p className="text-sm text-ink-3">Saved in this browser only. Back it up from <Link href="/saved" className="underline underline-offset-4">Saved</Link>.</p>
        </aside>
      </div>
    </div>
  );
}
