"use client";

import { AlertCircle, CheckCircle2, Inbox, SearchX, Trash2, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { DemoFrame, VariantSwitch, demoButton, demoInput, demoPrimary, sampleItems } from "../DemoKit";

/** Toast, banner and inline message for three kinds of news. */
export function MessagesDemo() {
  const [toast, setToast] = useState(false);
  const [banner, setBanner] = useState(true);
  const [inline, setInline] = useState(false);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(false), 6000);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <DemoFrame caption="Toast: brief confirmation of something you just did. Banner: a lasting condition that affects the whole page. Inline: about one specific thing, shown next to it.">
      <div className="flex flex-col gap-4 pb-14">
        {banner && (
          <div className="flex items-start gap-2 rounded-sm border border-warn/40 bg-warn-wash p-3 text-sm">
            <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0 text-warn" />
            <p className="flex-1">Bank payouts are paused until 9 am on Monday for scheduled maintenance.</p>
            <button type="button" onClick={() => setBanner(false)} className="grid size-8 place-items-center rounded-sm hover:bg-paper" aria-label="Dismiss maintenance notice"><X aria-hidden className="size-4" /></button>
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setToast(true)} className={demoButton}>Send invoice</button>
          <button type="button" onClick={() => setInline(true)} className={demoButton}>Charge saved card</button>
          {!banner && <button type="button" onClick={() => setBanner(true)} className={demoButton}>Show banner again</button>}
        </div>
        <div role="alert" className="empty:hidden">
          {inline && <p className="flex items-start gap-2 text-sm text-danger"><AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />The card ending 4242 has expired. Ask the customer for a new card.</p>}
        </div>
        <div role="status" className="absolute bottom-3 left-3 right-3 flex justify-center">
          {toast && (
            <div className="flex items-center gap-2 rounded-md bg-ink px-3 py-2 text-sm text-paper shadow-lg">
              <CheckCircle2 aria-hidden className="size-4" />Invoice sent to Lumen Studio.
              <button type="button" onClick={() => setToast(false)} className="ml-1 grid size-7 place-items-center rounded-sm hover:bg-paper/15" aria-label="Dismiss"><X aria-hidden className="size-3.5" /></button>
            </div>
          )}
        </div>
      </div>
    </DemoFrame>
  );
}

/** Skeleton, spinner and progress bar for the same wait. */
export function LoadingDemo() {
  const [variant, setVariant] = useState<"skeleton" | "spinner" | "progress">("skeleton");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!loading) return;
    const start = Date.now();
    const iv = setInterval(() => {
      const p = Math.min(100, ((Date.now() - start) / 2400) * 100);
      setProgress(p);
      if (p >= 100) { clearInterval(iv); setLoading(false); }
    }, 120);
    return () => clearInterval(iv);
  }, [loading]);

  return (
    <div>
      <VariantSwitch label="While loading, show a" value={variant} onChange={(v) => { setLoading(false); setVariant(v); }} options={[{ value: "skeleton", label: "Skeleton screen" }, { value: "spinner", label: "Spinner" }, { value: "progress", label: "Progress indicator" }]} />
      <DemoFrame caption={variant === "skeleton" ? "Skeleton: the layout appears at once, so content does not jump when it arrives." : variant === "spinner" ? "Spinner: says something is happening, but not how long. Fine for short, unknown waits." : "Progress bar: for longer tasks where you can measure progress."}>
        <button type="button" onClick={() => { setProgress(0); setLoading(true); }} disabled={loading} className={`${demoPrimary} mb-4 disabled:opacity-50`}>Load invoices</button>
        <div aria-busy={loading} aria-live="polite">
          {loading ? (
            variant === "skeleton" ? (
              <div className="flex flex-col gap-2" aria-label="Loading invoices">
                <span className="sr-only">Loading invoices</span>
                {[0, 1, 2].map((i) => <div key={i} className="flex gap-3"><div className="skeleton h-4 w-24" /><div className="skeleton h-4 flex-1" /></div>)}
              </div>
            ) : variant === "spinner" ? (
              <p className="flex items-center gap-2 text-sm text-ink-2"><span aria-hidden className="size-4 animate-spin rounded-full border-2 border-line-strong border-t-ink motion-reduce:animate-none" />Loading invoices…</p>
            ) : (
              <div>
                <label className="text-sm text-ink-2" htmlFor="demo-progress">Importing 3 invoices</label>
                <progress id="demo-progress" max={100} value={Math.round(progress)} className="mt-1 block h-2 w-full max-w-sm overflow-hidden rounded-full [&::-moz-progress-bar]:bg-ink [&::-webkit-progress-bar]:bg-line [&::-webkit-progress-value]:bg-ink" />
              </div>
            )
          ) : (
            <ul className="divide-y divide-line text-sm">
              {sampleItems.slice(0, 3).map((it) => <li key={it.id} className="flex gap-3 py-1.5"><span className="w-24 tabular-nums">{it.id}</span><span>{it.name}</span></li>)}
            </ul>
          )}
        </div>
      </DemoFrame>
    </div>
  );
}

/** Ask before deleting, or delete and offer undo. */
export function UndoDemo() {
  const [variant, setVariant] = useState<"confirm" | "undo">("undo");
  const [items, setItems] = useState(sampleItems.slice(0, 4));
  const [removed, setRemoved] = useState<{ item: (typeof sampleItems)[number]; index: number } | null>(null);
  const [asking, setAsking] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const id = useId();

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (asking && !d.open) d.showModal();
    if (!asking && d.open) d.close();
  }, [asking]);

  useEffect(() => {
    if (!removed) return;
    const t = setTimeout(() => setRemoved(null), 8000);
    return () => clearTimeout(t);
  }, [removed]);

  function remove(itemId: string) {
    const index = items.findIndex((i) => i.id === itemId);
    setRemoved({ item: items[index], index });
    setItems(items.filter((i) => i.id !== itemId));
  }
  function undo() {
    if (!removed) return;
    const next = [...items];
    next.splice(removed.index, 0, removed.item);
    setItems(next);
    setRemoved(null);
  }

  return (
    <div>
      <VariantSwitch label="When deleting a draft" value={variant} onChange={(v) => { setVariant(v); setItems(sampleItems.slice(0, 4)); setRemoved(null); }} options={[{ value: "undo", label: "Undo" }, { value: "confirm", label: "Confirmation dialog" }]} />
      <DemoFrame caption={variant === "undo" ? "Delete happens at once, with an Undo for a few seconds. Fast for frequent, reversible actions." : "A dialog asks first. Slower, so keep it for actions that are rare or cannot be reversed."}>
        <ul className="divide-y divide-line text-sm">
          {items.map((it) => (
            <li key={it.id} className="flex items-center justify-between gap-2 py-1.5">
              <span>{it.id} · {it.name}</span>
              <button type="button" onClick={() => (variant === "undo" ? remove(it.id) : setAsking(it.id))} className="grid size-9 place-items-center rounded-sm text-ink-2 hover:bg-wash" aria-label={`Delete ${it.id}`}><Trash2 aria-hidden className="size-4" /></button>
            </li>
          ))}
        </ul>
        {!items.length && <p className="text-sm text-ink-2">No drafts left. <button type="button" onClick={() => setItems(sampleItems.slice(0, 4))} className="font-medium text-accent underline underline-offset-4">Reset example</button></p>}
        <div role="status" className="mt-3 min-h-10">
          {variant === "undo" && removed && (
            <div className="inline-flex items-center gap-3 rounded-md bg-ink px-3 py-2 text-sm text-paper">
              Deleted {removed.item.id}.
              <button type="button" onClick={undo} className="font-semibold underline underline-offset-4">Undo</button>
            </div>
          )}
        </div>
        <dialog ref={dialogRef} aria-labelledby={id} onClose={() => setAsking(null)} className="m-auto w-[min(22rem,calc(100vw-2rem))] rounded-lg border border-line-strong bg-paper p-5 text-ink">
          <h3 id={id} className="text-lg font-semibold">Delete {asking}?</h3>
          <p className="mt-2 text-sm text-ink-2">The draft and its notes will be removed.</p>
          <div className="mt-5 flex justify-end gap-2">
            <button type="button" onClick={() => setAsking(null)} className={demoButton}>Keep draft</button>
            <button type="button" onClick={() => { if (asking) { setItems(items.filter((i) => i.id !== asking)); } setAsking(null); }} className="inline-flex min-h-10 items-center rounded-sm bg-danger px-3 text-sm font-medium text-paper">Delete draft</button>
          </div>
        </dialog>
      </DemoFrame>
    </div>
  );
}

/** Three reasons a list can be empty, each with its own message and next step. */
export function EmptyDemo() {
  const [variant, setVariant] = useState<"first" | "zero" | "cleared">("first");
  const content = {
    first: { icon: Inbox, title: "No invoices yet", body: "Invoices you create or import will appear here.", action: "Create an invoice" },
    zero: { icon: SearchX, title: "No invoices match “Lumne”", body: "Check the spelling, or search by invoice number instead.", action: "Clear search" },
    cleared: { icon: CheckCircle2, title: "Nothing overdue", body: "Every invoice has been paid or is not yet due.", action: "View all invoices" },
  }[variant];
  const Icon = content.icon;
  return (
    <div>
      <VariantSwitch label="Empty because" value={variant} onChange={setVariant} options={[{ value: "first", label: "First use" }, { value: "zero", label: "No results" }, { value: "cleared", label: "All done" }]} />
      <DemoFrame caption="Each empty state says why it is empty and offers the most likely next step.">
        <div className="rounded-md border border-dashed border-line-strong px-4 py-8 text-center">
          <Icon aria-hidden className="mx-auto size-6 text-ink-3" />
          <h3 className="mt-2 font-semibold">{content.title}</h3>
          <p className="mt-1 text-sm text-ink-2">{content.body}</p>
          <button type="button" className={`${demoButton} mt-4`}>{content.action}</button>
        </div>
      </DemoFrame>
    </div>
  );
}

/** Validate a field when you leave it, or the whole form when you submit. */
export function ValidationDemo() {
  const [variant, setVariant] = useState<"inline" | "submit">("inline");
  const [values, setValues] = useState({ email: "", postal: "" });
  const [errors, setErrors] = useState<Partial<Record<"email" | "postal", string>>>({});
  const [sent, setSent] = useState(false);
  const summary = useRef<HTMLDivElement>(null);
  const id = useId();

  const check = (k: "email" | "postal", v: string) => {
    if (k === "email") return !v ? "Enter an email address" : /^\S+@\S+\.\S+$/.test(v) ? undefined : "Enter an email address in the format name@example.com";
    return !v ? "Enter a postal code" : /^\d{6}$/.test(v) ? undefined : "Postal code must be 6 digits";
  };

  function blur(k: "email" | "postal") {
    if (variant === "inline") setErrors((e) => ({ ...e, [k]: check(k, values[k]) }));
  }
  function change(k: "email" | "postal", v: string) {
    setValues((s) => ({ ...s, [k]: v }));
    setSent(false);
    if (errors[k] && !check(k, v)) setErrors((e) => ({ ...e, [k]: undefined }));
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    const next = { email: check("email", values.email), postal: check("postal", values.postal) };
    setErrors(next);
    if (next.email || next.postal) {
      if (variant === "submit") requestAnimationFrame(() => summary.current?.focus());
      else document.getElementById(`${id}-${next.email ? "email" : "postal"}`)?.focus();
    } else setSent(true);
  }
  const list = (Object.entries(errors) as ["email" | "postal", string | undefined][]).filter(([, v]) => v);

  return (
    <div>
      <VariantSwitch label="Check answers" value={variant} onChange={(v) => { setVariant(v); setErrors({}); setSent(false); }} options={[{ value: "inline", label: "Inline validation (on blur)" }, { value: "submit", label: "Validation on submit" }]} />
      <DemoFrame caption={variant === "inline" ? "Errors appear when you leave a field, never while you are still typing, and clear as soon as the answer is fixed." : "Nothing is checked until you submit. Then a summary lists every problem and links to each field."}>
        <form noValidate onSubmit={submit} className="flex max-w-sm flex-col gap-3">
          {variant === "submit" && list.length > 0 && (
            <div ref={summary} tabIndex={-1} role="alert" aria-labelledby={id + "-sum"} className="rounded-sm border-2 border-danger p-3">
              <h3 id={id + "-sum"} className="font-semibold">There is a problem</h3>
              <ul className="mt-1 text-sm">{list.map(([k, v]) => <li key={k}><a href={`#${id}-${k}`} className="text-danger underline underline-offset-4">{v}</a></li>)}</ul>
            </div>
          )}
          {(["email", "postal"] as const).map((k) => (
            <div key={k}>
              <label htmlFor={`${id}-${k}`} className="block text-sm font-medium">{k === "email" ? "Email address" : "Postal code"}</label>
              {errors[k] && <p id={`${id}-${k}-err`} className="text-sm font-medium text-danger"><span className="sr-only">Error: </span>{errors[k]}</p>}
              <input id={`${id}-${k}`} value={values[k]} inputMode={k === "postal" ? "numeric" : "email"} autoComplete={k === "postal" ? "postal-code" : "email"} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${id}-${k}-err` : undefined} onBlur={() => blur(k)} onChange={(e) => change(k, e.target.value)} className={`${demoInput} mt-1 ${errors[k] ? "border-2 border-danger" : ""} ${k === "postal" ? "max-w-32" : ""}`} />
            </div>
          ))}
          <button className={`${demoPrimary} self-start`}>Save details</button>
          <p role="status" className="text-sm text-ok">{sent ? "Details saved." : ""}</p>
        </form>
      </DemoFrame>
    </div>
  );
}
