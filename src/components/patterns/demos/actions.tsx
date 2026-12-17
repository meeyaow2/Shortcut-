"use client";

import { Archive, Copy, Download, MoreHorizontal, Pencil, Send, Trash2 } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { DemoFrame, VariantSwitch, demoButton, demoInput, demoPrimary, money, sampleItems } from "../DemoKit";

const tertiary = "inline-flex min-h-10 items-center px-2 text-sm font-medium text-accent underline underline-offset-4";

/** One clear primary action versus everything shouting at once. */
export function HierarchyDemo() {
  const [variant, setVariant] = useState<"clear" | "flat">("clear");
  return (
    <div>
      <VariantSwitch label="Button styles" value={variant} onChange={setVariant} options={[{ value: "clear", label: "Clear hierarchy" }, { value: "flat", label: "Everything primary" }]} />
      <DemoFrame caption={variant === "clear" ? "One primary action, the one most people want. The rest are quieter but still easy to find." : "When every button is primary, none of them is. People have to read them all to find the main one."}>
        <h3 className="font-semibold">INV-1044 · Lumen Studio</h3>
        <p className="mt-1 text-sm text-ink-2">Draft, {money(2150)}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {variant === "clear" ? (
            <>
              <button type="button" className={demoPrimary}>Send invoice</button>
              <button type="button" className={demoButton}>Preview</button>
              <button type="button" className={tertiary}>Save as draft</button>
            </>
          ) : (
            ["Send invoice", "Preview", "Save as draft", "Duplicate"].map((l) => <button key={l} type="button" className={demoPrimary}>{l}</button>)
          )}
        </div>
      </DemoFrame>
    </div>
  );
}

const tools = [
  { icon: Download, label: "Download PDF", key: "D" },
  { icon: Copy, label: "Duplicate", key: "U" },
  { icon: Archive, label: "Archive", key: "A" },
  { icon: Send, label: "Send reminder", key: "R" },
];

/** Icon-only buttons with tooltips versus labelled buttons. */
export function IconButtonsDemo() {
  const [variant, setVariant] = useState<"icon" | "label">("icon");
  const [hover, setHover] = useState<number | null>(null);
  return (
    <div>
      <VariantSwitch label="Toolbar" value={variant} onChange={setVariant} options={[{ value: "icon", label: "Icon-only buttons" }, { value: "label", label: "Labelled buttons" }]} />
      <DemoFrame caption={variant === "icon" ? "Compact, but people must hover or focus to learn what each does. Each button still needs an accessible name." : "Takes more room, but nothing needs guessing. Better for actions used rarely."}>
        <div role="toolbar" aria-label="Invoice actions" className="flex flex-wrap gap-1">
          {tools.map((t, i) => {
            const Icon = t.icon;
            return variant === "icon" ? (
              <span key={t.label} className="relative">
                <button type="button" aria-label={t.label} aria-describedby={hover === i ? `tip-${i}` : undefined} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} className="grid size-10 place-items-center rounded-sm border border-line-strong hover:border-ink">
                  <Icon aria-hidden className="size-4" />
                </button>
                {hover === i && <span id={`tip-${i}`} role="tooltip" className="absolute left-1/2 top-full z-10 mt-1 -translate-x-1/2 whitespace-nowrap rounded-sm bg-ink px-2 py-1 text-xs text-paper">{t.label}</span>}
              </span>
            ) : (
              <button key={t.label} type="button" className={demoButton}><Icon aria-hidden className="size-4" />{t.label}</button>
            );
          })}
        </div>
      </DemoFrame>
    </div>
  );
}

/** Select rows and act on them together. */
export function BulkDemo() {
  const [items, setItems] = useState(sampleItems);
  const [sel, setSel] = useState<string[]>([]);
  const [msg, setMsg] = useState("");
  const all = useRef<HTMLInputElement>(null);
  const allOn = sel.length === items.length && items.length > 0;

  useEffect(() => { if (all.current) all.current.indeterminate = sel.length > 0 && !allOn; }, [sel, allOn]);

  function archive() {
    setItems(items.filter((i) => !sel.includes(i.id)));
    setMsg(`${sel.length} invoice${sel.length === 1 ? "" : "s"} archived.`);
    setSel([]);
  }

  return (
    <DemoFrame caption="Select rows to reveal the bulk actions, and say how many are selected. Row actions stay available for one-off changes.">
      <div className="mb-2 flex min-h-10 flex-wrap items-center gap-3">
        {sel.length ? (
          <>
            <p className="text-sm font-medium">{sel.length} selected</p>
            <button type="button" onClick={archive} className={demoButton}>Archive selected</button>
            <button type="button" onClick={() => setSel([])} className={tertiary}>Clear selection</button>
          </>
        ) : (
          <p className="text-sm text-ink-2">{items.length ? "Select invoices to act on several at once." : <>All archived. <button type="button" className="font-medium text-accent underline underline-offset-4" onClick={() => { setItems(sampleItems); setMsg(""); }}>Reset example</button></>}</p>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[22rem] text-left text-sm">
          <caption className="sr-only">Invoices</caption>
          <thead>
            <tr className="border-b border-line-strong">
              <th scope="col" className="w-10 py-2"><input ref={all} type="checkbox" checked={allOn} onChange={(e) => setSel(e.target.checked ? items.map((i) => i.id) : [])} aria-label="Select all invoices" className="size-4 accent-[var(--color-ink)]" /></th>
              <th scope="col" className="py-2 font-medium text-ink-2">Invoice</th>
              <th scope="col" className="py-2 font-medium text-ink-2">Customer</th>
              <th scope="col" className="py-2 text-right font-medium text-ink-2">Amount</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it) => (
              <tr key={it.id} className={`border-b border-line ${sel.includes(it.id) ? "bg-accent-wash" : ""}`}>
                <td className="py-2"><input type="checkbox" checked={sel.includes(it.id)} onChange={(e) => setSel(e.target.checked ? [...sel, it.id] : sel.filter((s) => s !== it.id))} aria-label={`Select ${it.id}`} className="size-4 accent-[var(--color-ink)]" /></td>
                <td className="py-2 tabular-nums">{it.id}</td>
                <td className="py-2">{it.name}</td>
                <td className="py-2 text-right tabular-nums">{money(it.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p role="status" className="mt-2 min-h-5 text-sm text-ok">{msg}</p>
    </DemoFrame>
  );
}

const rowActions = [
  { icon: Pencil, label: "Edit" },
  { icon: Copy, label: "Duplicate" },
  { icon: Download, label: "Download" },
  { icon: Trash2, label: "Delete" },
];

function RowMenu({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const btn = useRef<HTMLButtonElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  useEffect(() => { if (open) items.current[active]?.focus(); }, [open, active]);

  function close(focus = true) {
    setOpen(false);
    if (focus) btn.current?.focus();
  }
  function onKey(e: KeyboardEvent) {
    const n = rowActions.length;
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((active + 1) % n); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((active - 1 + n) % n); }
    else if (e.key === "Home") { e.preventDefault(); setActive(0); }
    else if (e.key === "End") { e.preventDefault(); setActive(n - 1); }
    else if (e.key === "Escape" || e.key === "Tab") close(e.key === "Escape");
  }

  return (
    <div className="relative">
      <button ref={btn} type="button" aria-haspopup="menu" aria-expanded={open} aria-controls={id} aria-label={`Actions for ${name}`} onClick={() => { setActive(0); setOpen(!open); }} onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); setActive(0); setOpen(true); } }} className="grid size-9 place-items-center rounded-sm text-ink-2 hover:bg-wash">
        <MoreHorizontal aria-hidden className="size-4" />
      </button>
      {open && (
        <div id={id} role="menu" aria-label={`Actions for ${name}`} onKeyDown={onKey} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }} className="absolute right-0 top-full z-10 mt-1 w-40 rounded-md border border-line-strong bg-paper py-1 shadow-lg">
          {rowActions.map((a, i) => {
            const Icon = a.icon;
            return (
              <button key={a.label} ref={(el) => { items.current[i] = el; }} role="menuitem" type="button" tabIndex={i === active ? 0 : -1} onClick={() => close()} className={`flex min-h-10 w-full items-center gap-2 px-3 text-left text-sm hover:bg-wash focus:bg-wash ${a.label === "Delete" ? "text-danger" : ""}`}>
                <Icon aria-hidden className="size-4" />{a.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/** Actions hidden in a menu versus shown on every row. */
export function MenuDemo() {
  const [variant, setVariant] = useState<"menu" | "visible">("menu");
  return (
    <div>
      <VariantSwitch label="Row actions" value={variant} onChange={setVariant} options={[{ value: "menu", label: "Overflow menu" }, { value: "visible", label: "Visible actions" }]} />
      <DemoFrame caption={variant === "menu" ? "Tidy and scales to many actions, but hides them: people must open the menu to discover them. Arrow keys move through the menu, Escape closes it." : "Every action is visible and one click away. Works when there are two or three, and gets noisy beyond that."}>
        <ul className="divide-y divide-line text-sm">
          {sampleItems.slice(0, 3).map((it) => (
            <li key={it.id} className="flex items-center justify-between gap-2 py-1.5">
              <span>{it.id} · {it.name}</span>
              {variant === "menu" ? <RowMenu name={it.id} /> : (
                <div className="flex gap-1">
                  {rowActions.slice(0, 3).map((a) => { const Icon = a.icon; return <button key={a.label} type="button" aria-label={`${a.label} ${it.id}`} className="grid size-9 place-items-center rounded-sm text-ink-2 hover:bg-wash"><Icon aria-hidden className="size-4" /></button>; })}
                </div>
              )}
            </li>
          ))}
        </ul>
      </DemoFrame>
    </div>
  );
}

/** Match the friction to the damage: undo, a confirmation, or typing the name. */
export function DestructiveDemo() {
  const [variant, setVariant] = useState<"confirm" | "type">("confirm");
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const id = useId();
  const target = "Harbour Logistics";

  function open() { setTyped(""); setDone(false); dialogRef.current?.showModal(); }
  function confirm() { dialogRef.current?.close(); setDone(true); }

  return (
    <div>
      <VariantSwitch label="Before deleting a customer" value={variant} onChange={setVariant} options={[{ value: "confirm", label: "Confirmation dialog" }, { value: "type", label: "Type to confirm" }]} />
      <DemoFrame caption={variant === "confirm" ? "A dialog that names the thing and the consequence. The button says what it does, not “OK”." : "For permanent damage to a lot of data. Typing the name stops a reflex click, but slows everyone, so use it rarely."}>
        <p className="text-sm">{target} · 14 invoices</p>
        <button type="button" onClick={open} className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-sm border border-danger px-3 text-sm font-medium text-danger hover:bg-danger-wash"><Trash2 aria-hidden className="size-4" />Delete customer</button>
        <p role="status" className="mt-2 min-h-5 text-sm">{done ? `${target} deleted (in this example, nothing was really removed).` : ""}</p>
        <dialog ref={dialogRef} aria-labelledby={id} aria-describedby={id + "d"} className="m-auto w-[min(24rem,calc(100vw-2rem))] rounded-lg border border-line-strong bg-paper p-5 text-ink">
          <h3 id={id} className="text-lg font-semibold">Delete {target}?</h3>
          <p id={id + "d"} className="mt-2 text-sm text-ink-2">This permanently deletes the customer and their 14 invoices. You cannot undo this.</p>
          {variant === "type" && (
            <div className="mt-4">
              <label htmlFor={id + "t"} className="block text-sm font-medium">Type <strong>{target}</strong> to confirm</label>
              <input id={id + "t"} value={typed} onChange={(e) => setTyped(e.target.value)} autoComplete="off" className={`${demoInput} mt-1`} />
            </div>
          )}
          <div className="mt-5 flex flex-wrap justify-end gap-2">
            <button type="button" onClick={() => dialogRef.current?.close()} className={demoButton}>Keep customer</button>
            <button type="button" onClick={confirm} disabled={variant === "type" && typed.trim() !== target} className="inline-flex min-h-10 items-center rounded-sm bg-danger px-3 text-sm font-medium text-paper disabled:opacity-50">Delete customer</button>
          </div>
        </dialog>
      </DemoFrame>
    </div>
  );
}
