"use client";

import { Check, Pencil } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { DemoFrame, VariantSwitch, demoButton, demoInput, demoPrimary } from "../DemoKit";

function Field({ label, hint, children, id }: { label: string; hint?: string; children: ReactNode; id: string }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium">{label}</label>
      {hint && <p id={id + "-hint"} className="text-sm text-ink-2">{hint}</p>}
      <div className="mt-1">{children}</div>
    </div>
  );
}

const steps = ["Customer", "Items", "Review"];

/** The same short form on one page and split into steps. */
export function FormStepsDemo() {
  const [variant, setVariant] = useState<"single" | "steps">("steps");
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const id = useId();

  useEffect(() => { if (variant === "steps") heading.current?.focus(); }, [step, variant]);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (variant === "steps" && step < steps.length - 1) setStep(step + 1);
    else setDone(true);
  }
  function reset(v = variant) { setVariant(v); setStep(0); setDone(false); }

  const customer = <Field id={id + "c"} label="Customer name"><input id={id + "c"} className={demoInput} defaultValue="Lumen Studio" /></Field>;
  const items = <Field id={id + "i"} label="Description of work"><input id={id + "i"} className={demoInput} defaultValue="Brand workshop, 2 days" /></Field>;
  const review = <p className="text-sm text-ink-2">Lumen Studio · Brand workshop, 2 days · S$2,150</p>;

  return (
    <div>
      <VariantSwitch label="Form layout" value={variant} onChange={reset} options={[{ value: "single", label: "Single page" }, { value: "steps", label: "Multi-step" }]} />
      <DemoFrame caption={variant === "single" ? "Everything visible: easy to check and change before sending. Suits short forms." : "One topic per step with progress shown. Suits long forms or when answers change later questions."}>
        {done ? (
          <div role="status"><p className="font-semibold">Invoice created.</p><button type="button" onClick={() => reset()} className="mt-2 text-sm font-medium text-accent underline underline-offset-4">Start again</button></div>
        ) : (
          <form onSubmit={submit} className="flex max-w-sm flex-col gap-4">
            {variant === "single" ? (
              <>{customer}{items}<button className={`${demoPrimary} self-start`}>Create invoice</button></>
            ) : (
              <>
                <div>
                  <p className="text-sm text-ink-2">Step {step + 1} of {steps.length}</p>
                  <h3 ref={heading} tabIndex={-1} className="text-lg font-semibold">{steps[step]}</h3>
                  <ol className="mt-2 flex gap-1" aria-hidden>{steps.map((s, i) => <li key={s} className={`h-1 flex-1 rounded-full ${i <= step ? "bg-ink" : "bg-line"}`} />)}</ol>
                </div>
                {step === 0 && customer}
                {step === 1 && items}
                {step === 2 && review}
                <div className="flex gap-2">
                  {step > 0 && <button type="button" onClick={() => setStep(step - 1)} className={demoButton}>Back</button>}
                  <button className={demoPrimary}>{step < steps.length - 1 ? "Continue" : "Create invoice"}</button>
                </div>
              </>
            )}
          </form>
        )}
      </DemoFrame>
    </div>
  );
}

const terms = ["7 days", "14 days", "30 days", "60 days"];
const countries = ["Singapore", "Malaysia", "Indonesia", "Thailand", "Philippines", "Vietnam", "Australia", "Japan", "India", "United Kingdom", "United States"];

/** Radios show every option; a select hides them until opened. */
export function ChoiceDemo() {
  const [term, setTerm] = useState("30 days");
  const id = useId();
  return (
    <DemoFrame caption="Four options: radios let people compare them at a glance. Eleven options: a select saves space, and typing the first letter jumps to a match.">
      <div className="grid gap-6 sm:grid-cols-2">
        <fieldset>
          <legend className="text-sm font-medium">Payment terms</legend>
          <div className="mt-1">
            {terms.map((t) => (
              <label key={t} className="flex min-h-10 items-center gap-2 text-sm">
                <input type="radio" name={id + "t"} value={t} checked={term === t} onChange={() => setTerm(t)} className="size-4 accent-[var(--color-ink)]" />{t}
              </label>
            ))}
          </div>
        </fieldset>
        <Field id={id + "c"} label="Billing country">
          <select id={id + "c"} className={demoInput} defaultValue="Singapore">{countries.map((c) => <option key={c}>{c}</option>)}</select>
        </Field>
      </div>
    </DemoFrame>
  );
}

/** A checkbox waits for Save; a switch takes effect at once. */
export function ToggleDemo() {
  const [reminders, setReminders] = useState(true);
  const [status, setStatus] = useState("");
  const [copy, setCopy] = useState(false);
  const [saved, setSaved] = useState(false);
  const id = useId();
  return (
    <DemoFrame caption="The switch changes the setting immediately and says so. The checkbox is part of a form and only applies when you save.">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-3">Switch</p>
          <div className="flex items-center justify-between gap-3">
            <span id={id + "l"} className="text-sm">Automatic reminders</span>
            <button type="button" role="switch" aria-checked={reminders} aria-labelledby={id + "l"} onClick={() => { setReminders(!reminders); setStatus(`Reminders turned ${reminders ? "off" : "on"}`); }} className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${reminders ? "bg-ink" : "bg-line-strong"}`}>
              <span className={`absolute top-1 size-5 rounded-full bg-paper transition-[left] ${reminders ? "left-6" : "left-1"}`} />
            </button>
          </div>
          <p role="status" className="mt-2 min-h-5 text-sm text-ink-2">{status}</p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); setSaved(true); }}>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-3">Checkbox</p>
          <label className="flex min-h-10 items-center gap-2 text-sm">
            <input type="checkbox" checked={copy} onChange={(e) => { setCopy(e.target.checked); setSaved(false); }} className="size-4 accent-[var(--color-ink)]" />
            Send me a copy of each invoice
          </label>
          <button className={`${demoPrimary} mt-2`}>Save preferences</button>
          <p role="status" className="mt-2 min-h-5 text-sm text-ink-2">{saved ? "Preferences saved." : ""}</p>
        </form>
      </div>
    </DemoFrame>
  );
}

/** Edit one value in place versus opening a form for several. */
export function InlineEditDemo() {
  const [name, setName] = useState("Harbour Logistics");
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(name);
  const [form, setForm] = useState(false);
  const editBtn = useRef<HTMLButtonElement>(null);
  const id = useId();

  function save(e: FormEvent) {
    e.preventDefault();
    if (draft.trim()) setName(draft.trim());
    setEditing(false);
    requestAnimationFrame(() => editBtn.current?.focus());
  }

  return (
    <DemoFrame caption="Inline: one field, saved in place, layout does not jump. Form: several related fields saved together.">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-3">Inline edit</p>
          {editing ? (
            <form onSubmit={save} className="flex items-center gap-1.5" onKeyDown={(e) => { if (e.key === "Escape") { setEditing(false); setDraft(name); requestAnimationFrame(() => editBtn.current?.focus()); } }}>
              <label htmlFor={id + "n"} className="sr-only">Customer name</label>
              <input id={id + "n"} autoFocus value={draft} onChange={(e) => setDraft(e.target.value)} className={`${demoInput} h-9`} />
              <button className="grid size-9 shrink-0 place-items-center rounded-sm bg-ink text-paper" aria-label="Save name"><Check aria-hidden className="size-4" /></button>
            </form>
          ) : (
            <div className="flex min-h-9 items-center gap-1.5">
              <span className="font-semibold">{name}</span>
              <button ref={editBtn} type="button" onClick={() => { setDraft(name); setEditing(true); }} className="grid size-9 place-items-center rounded-sm text-ink-2 hover:bg-wash" aria-label={`Edit name, ${name}`}><Pencil aria-hidden className="size-4" /></button>
            </div>
          )}
        </div>
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-3">Edit form</p>
          {form ? (
            <form onSubmit={(e) => { e.preventDefault(); setForm(false); }} className="flex flex-col gap-3">
              <Field id={id + "a"} label="Billing address"><input id={id + "a"} className={demoInput} defaultValue="10 Pasir Panjang Road" /></Field>
              <Field id={id + "p"} label="Postal code"><input id={id + "p"} className={`${demoInput} max-w-32`} inputMode="numeric" defaultValue="117438" /></Field>
              <div className="flex gap-2"><button className={demoPrimary}>Save address</button><button type="button" onClick={() => setForm(false)} className={demoButton}>Cancel</button></div>
            </form>
          ) : (
            <div><p className="text-sm">10 Pasir Panjang Road<br />Singapore 117438</p><button type="button" onClick={() => setForm(true)} className={`${demoButton} mt-2`}>Edit address</button></div>
          )}
        </div>
      </div>
    </DemoFrame>
  );
}

/** Saving as you type versus saving when you choose to. */
export function AutosaveDemo() {
  const [variant, setVariant] = useState<"auto" | "explicit">("auto");
  const [text, setText] = useState("Thanks for your business.");
  const [saved, setSaved] = useState(text);
  const [state, setState] = useState<"idle" | "saved">("idle");
  const id = useId();

  useEffect(() => {
    if (variant !== "auto" || text === saved) return;
    const t = setTimeout(() => { setSaved(text); setState("saved"); }, 800);
    return () => clearTimeout(t);
  }, [text, saved, variant]);

  const dirty = text !== saved;
  return (
    <div>
      <VariantSwitch label="Saving" value={variant} onChange={(v) => { setVariant(v); setSaved(text); setState("idle"); }} options={[{ value: "auto", label: "Auto-save" }, { value: "explicit", label: "Explicit save" }]} />
      <DemoFrame caption={variant === "auto" ? "Type in the box: changes save shortly after you stop, and the status says so." : "Nothing is kept until you save. The button shows when there are unsaved changes."}>
        <div className="max-w-sm">
          <Field id={id} label="Note on invoice"><textarea id={id} rows={3} value={text} onChange={(e) => setText(e.target.value)} className={`${demoInput} h-auto py-2`} /></Field>
          <div className="mt-2 flex min-h-10 items-center gap-3">
            {variant === "explicit" && <button type="button" onClick={() => { setSaved(text); setState("saved"); }} disabled={!dirty} className={`${demoPrimary} disabled:opacity-50`}>Save note</button>}
            <p role="status" className="text-sm text-ink-2">{variant === "auto" ? (dirty ? "Saving…" : state === "saved" ? "All changes saved" : "") : dirty ? "Unsaved changes" : state === "saved" ? "Saved" : ""}</p>
          </div>
        </div>
      </DemoFrame>
    </div>
  );
}

/** Mark the exception: optional fields when most are required, and the reverse. */
export function RequiredDemo() {
  const [variant, setVariant] = useState<"optional" | "required">("optional");
  const id = useId();
  const fields = [
    { label: "Full name", req: true },
    { label: "Email address", req: true },
    { label: "Company", req: false },
    { label: "Phone number", req: true },
  ];
  return (
    <div>
      <VariantSwitch label="Mark" value={variant} onChange={setVariant} options={[{ value: "optional", label: "Optional fields" }, { value: "required", label: "Required fields" }]} />
      <DemoFrame caption={variant === "optional" ? "Most fields are required, so only the exception is marked, in words." : "Asterisks on every required field. If you use them, explain them at the top, and mark them for assistive tech too."}>
        <form className="flex max-w-sm flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
          {variant === "required" && <p className="text-sm text-ink-2">Fields marked <span aria-hidden className="text-danger">*</span><span className="sr-only">with an asterisk</span> are required.</p>}
          {fields.map((f, i) => (
            <div key={f.label}>
              <label htmlFor={`${id}${i}`} className="block text-sm font-medium">
                {f.label}
                {variant === "optional" && !f.req && <span className="font-normal text-ink-2"> (optional)</span>}
                {variant === "required" && f.req && <span aria-hidden className="text-danger"> *</span>}
              </label>
              <input id={`${id}${i}`} required={f.req} className={`${demoInput} mt-1`} />
            </div>
          ))}
        </form>
      </DemoFrame>
    </div>
  );
}
