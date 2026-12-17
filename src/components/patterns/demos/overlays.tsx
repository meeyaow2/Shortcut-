"use client";

import { ChevronDown, ChevronRight, Info, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { DemoFrame, VariantSwitch, demoButton, demoPrimary, sampleItems, money } from "../DemoKit";

const invoice = sampleItems[0];

function InvoiceDetails() {
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
      <dt className="text-ink-2">Customer</dt>
      <dd>{invoice.name}</dd>
      <dt className="text-ink-2">Owner</dt>
      <dd>{invoice.owner}</dd>
      <dt className="text-ink-2">Amount</dt>
      <dd>{money(invoice.amount)}</dd>
      <dt className="text-ink-2">Status</dt>
      <dd>{invoice.status}</dd>
    </dl>
  );
}

/** Modal, drawer and full page, opened from the same list row. */
export function OverlayDemo() {
  const [variant, setVariant] = useState<"modal" | "drawer" | "page">("modal");
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && variant === "modal" && !d.open) d.showModal();
    if ((!open || variant !== "modal") && d.open) d.close();
  }, [open, variant]);

  function close() {
    setOpen(false);
    openerRef.current?.focus();
  }

  return (
    <div>
      <VariantSwitch label="Open the invoice in a" value={variant} onChange={(v) => { setOpen(false); setVariant(v); }} options={[{ value: "modal", label: "A. Modal dialog" }, { value: "drawer", label: "B. Drawer (side sheet)" }, { value: "page", label: "C. Full page" }]} />
      <DemoFrame caption={variant === "modal" ? "The page behind is blocked until the dialog closes. Escape closes it and focus returns to the button." : variant === "drawer" ? "The list stays visible and usable beside the drawer." : "The details replace the list, with a way back. In a real product this would have its own URL."}>
        {variant === "page" && open ? (
          <div>
            <button type="button" onClick={close} className="mb-3 text-sm font-medium text-accent underline underline-offset-4">← Back to invoices</button>
            <h3 className="mb-3 text-lg font-semibold">{invoice.id}</h3>
            <InvoiceDetails />
          </div>
        ) : (
          <div className={variant === "drawer" && open ? "pr-[min(16rem,55%)]" : ""}>
            <p className="mb-2 text-sm font-semibold">Invoices</p>
            <ul className="divide-y divide-line rounded-sm border border-line text-sm">
              {sampleItems.slice(0, 3).map((it, i) => (
                <li key={it.id} className="flex items-center justify-between gap-2 px-3 py-2">
                  <span>{it.id} · {it.name}</span>
                  {i === 0 ? (
                    <button ref={openerRef} type="button" onClick={() => setOpen(true)} className={demoButton} aria-expanded={variant === "drawer" ? open : undefined}>View</button>
                  ) : (
                    <span className="text-ink-3">{it.status}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
        {variant === "drawer" && open && (
          <aside aria-labelledby={titleId} className="absolute inset-y-0 right-0 w-[min(16rem,55%)] border-l border-line-strong bg-paper p-4 shadow-[-8px_0_24px_rgba(20,23,31,0.08)]">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 id={titleId} className="font-semibold">{invoice.id}</h3>
              <button type="button" onClick={close} className="grid size-9 place-items-center rounded-sm hover:bg-wash" aria-label="Close details"><X aria-hidden className="size-4" /></button>
            </div>
            <InvoiceDetails />
          </aside>
        )}
        <dialog ref={dialogRef} aria-labelledby={titleId + "m"} onClose={() => { if (open) close(); }} className="m-auto w-[min(22rem,calc(100vw-2rem))] rounded-lg border border-line-strong bg-paper p-5 text-ink">
          <h3 id={titleId + "m"} className="mb-3 text-lg font-semibold">{invoice.id}</h3>
          <InvoiceDetails />
          <div className="mt-5 flex justify-end">
            <button type="button" onClick={close} className={demoPrimary}>Close</button>
          </div>
        </dialog>
      </DemoFrame>
    </div>
  );
}

/** Tooltip, popover and dialog for extra information. */
export function TooltipDemo() {
  const [tip, setTip] = useState(false);
  const [pop, setPop] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const tipId = useId();
  const popId = useId();
  const popBtn = useRef<HTMLButtonElement>(null);

  return (
    <DemoFrame caption="Hover or focus the first icon. Click the second and third. The tooltip holds a short hint only; the popover can hold a link; the dialog asks for a decision.">
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-2">
          <span className="text-sm">Processing fee</span>
          <span className="relative">
            <button type="button" aria-describedby={tipId} onMouseEnter={() => setTip(true)} onMouseLeave={() => setTip(false)} onFocus={() => setTip(true)} onBlur={() => setTip(false)} onKeyDown={(e) => e.key === "Escape" && setTip(false)} className="grid size-8 place-items-center rounded-full text-ink-2 hover:bg-wash" aria-label="About the processing fee">
              <Info aria-hidden className="size-4" />
            </button>
            <span id={tipId} role="tooltip" className={`absolute left-1/2 top-full z-10 mt-1 w-48 -translate-x-1/2 rounded-sm bg-ink px-2 py-1.5 text-xs text-paper ${tip ? "" : "hidden"}`}>2% of the invoice amount</span>
          </span>
          <span className="text-xs text-ink-3">Tooltip</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm">Payment terms</span>
          <span className="relative">
            <button ref={popBtn} type="button" aria-expanded={pop} aria-controls={popId} onClick={() => setPop(!pop)} className="grid size-8 place-items-center rounded-full text-ink-2 hover:bg-wash" aria-label="About payment terms">
              <Info aria-hidden className="size-4" />
            </button>
            {pop && (
              <div id={popId} role="group" aria-label="Payment terms" onKeyDown={(e) => { if (e.key === "Escape") { setPop(false); popBtn.current?.focus(); } }} className="absolute left-0 top-full z-10 mt-1 w-60 rounded-md border border-line-strong bg-paper p-3 text-sm shadow-lg">
                <p>Invoices are due 30 days after they are sent.</p>
                <a href="#terms" onClick={(e) => e.preventDefault()} className="mt-2 inline-block font-medium text-accent underline underline-offset-4">Change default terms</a>
              </div>
            )}
          </span>
          <span className="text-xs text-ink-3">Popover</span>
        </div>

        <div className="flex items-center gap-2">
          <button type="button" onClick={() => dialogRef.current?.showModal()} className={demoButton}>Waive the fee</button>
          <span className="text-xs text-ink-3">Dialog</span>
        </div>
        <dialog ref={dialogRef} aria-labelledby={popId + "d"} className="m-auto w-[min(22rem,calc(100vw-2rem))] rounded-lg border border-line-strong bg-paper p-5 text-ink">
          <h3 id={popId + "d"} className="text-lg font-semibold">Waive the processing fee?</h3>
          <p className="mt-2 text-sm text-ink-2">The customer will not be charged the 2% fee on this invoice.</p>
          <form method="dialog" className="mt-5 flex justify-end gap-2">
            <button value="cancel" className={demoButton}>Keep the fee</button>
            <button value="ok" className={demoPrimary}>Waive fee</button>
          </form>
        </dialog>
      </div>
    </DemoFrame>
  );
}

const tabPanels = [
  { id: "overview", label: "Overview", body: "Three invoices are overdue this month, worth S$5,380 in total." },
  { id: "activity", label: "Activity", body: "Priya sent INV-1046 yesterday. Arif saved INV-1044 as a draft." },
  { id: "settings", label: "Settings", body: "Reminders are sent 7 days before and 3 days after the due date." },
];

/** Tabs switch between different content; a segmented control changes the view of the same content. */
export function TabsDemo() {
  const [tab, setTab] = useState(0);
  const [view, setView] = useState<"Month" | "Quarter" | "Year">("Month");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();

  function onKey(e: KeyboardEvent) {
    const n = tabPanels.length;
    let next = tab;
    if (e.key === "ArrowRight") next = (tab + 1) % n;
    else if (e.key === "ArrowLeft") next = (tab - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    else return;
    e.preventDefault();
    setTab(next);
    refs.current[next]?.focus();
  }

  const totals = { Month: "S$8,670", Quarter: "S$27,140", Year: "S$104,300" };

  return (
    <DemoFrame caption="Tabs: different content in each panel, arrow keys move between tabs. Segmented control: one value, different views of it.">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-3">Tabs</p>
          <div role="tablist" aria-label="Account" className="flex border-b border-line" onKeyDown={onKey}>
            {tabPanels.map((t, i) => (
              <button key={t.id} ref={(el) => { refs.current[i] = el; }} role="tab" id={`${base}-t${i}`} aria-selected={tab === i} aria-controls={`${base}-p${i}`} tabIndex={tab === i ? 0 : -1} onClick={() => setTab(i)} className={`-mb-px min-h-10 border-b-2 px-3 text-sm ${tab === i ? "border-ink font-semibold" : "border-transparent text-ink-2 hover:text-ink"}`}>
                {t.label}
              </button>
            ))}
          </div>
          {tabPanels.map((t, i) => (
            <div key={t.id} role="tabpanel" id={`${base}-p${i}`} aria-labelledby={`${base}-t${i}`} hidden={tab !== i} tabIndex={0} className="pt-3 text-sm">{t.body}</div>
          ))}
        </div>
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-3">Segmented control</p>
          <VariantSwitch label="Revenue for this" value={view} onChange={setView} options={(["Month", "Quarter", "Year"] as const).map((v) => ({ value: v, label: v }))} />
          <p className="text-2xl font-semibold" aria-live="polite">{totals[view]}</p>
        </div>
      </div>
    </DemoFrame>
  );
}

const sections = ["Invoices", "Customers", "Reports", "Settings"];

/** The same product with sidebar or top navigation. */
export function NavLayoutDemo() {
  const [variant, setVariant] = useState<"sidebar" | "top">("sidebar");
  const [current, setCurrent] = useState("Invoices");
  const nav = (vertical: boolean) => (
    <nav aria-label="Product">
      <ul className={vertical ? "flex flex-col gap-0.5" : "flex flex-wrap gap-1"}>
        {sections.map((s) => (
          <li key={s}>
            <a href="#" onClick={(e) => { e.preventDefault(); setCurrent(s); }} aria-current={current === s ? "page" : undefined} className={`flex min-h-9 items-center rounded-sm px-2.5 text-sm ${current === s ? "bg-ink font-medium text-paper" : "text-ink-2 hover:bg-wash"}`}>{s}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
  return (
    <div>
      <VariantSwitch label="Navigation" value={variant} onChange={setVariant} options={[{ value: "sidebar", label: "Sidebar" }, { value: "top", label: "Top navigation" }]} />
      <DemoFrame caption={variant === "sidebar" ? "A sidebar has room for many sections and grows with the product, at the cost of horizontal space." : "Top navigation leaves the full width for content, but only fits a handful of sections."}>
        {variant === "sidebar" ? (
          <div className="flex gap-3">
            <div className="w-32 shrink-0 border-r border-line pr-3">{nav(true)}</div>
            <div className="min-w-0 flex-1"><h3 className="font-semibold">{current}</h3><p className="mt-1 text-sm text-ink-2">Content area.</p></div>
          </div>
        ) : (
          <div>
            <div className="border-b border-line pb-2">{nav(false)}</div>
            <h3 className="mt-3 font-semibold">{current}</h3><p className="mt-1 text-sm text-ink-2">Content area, full width.</p>
          </div>
        )}
      </DemoFrame>
    </div>
  );
}

const trail = ["Customers", "Harbour Logistics", "Invoices", "INV-1042"];

/** Breadcrumbs show where you are in a hierarchy; a back link returns to where you came from. */
export function BreadcrumbsDemo() {
  const [depth, setDepth] = useState(trail.length - 1);
  const [history, setHistory] = useState<number[]>([]);
  function go(i: number) {
    setHistory((h) => [...h, depth]);
    setDepth(i);
  }
  function back() {
    const prev = history.at(-1);
    if (prev === undefined) return;
    setHistory((h) => h.slice(0, -1));
    setDepth(prev);
  }
  return (
    <DemoFrame caption="Breadcrumbs jump up the hierarchy. Back retraces your own path, which may be different, for example after arriving from search.">
      <div className="flex flex-col gap-4">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-sm">
            {trail.slice(0, depth + 1).map((t, i) => (
              <li key={t} className="flex items-center gap-1">
                {i > 0 && <ChevronRight aria-hidden className="size-3.5 text-ink-3" />}
                {i === depth ? <span aria-current="page" className="font-semibold">{t}</span> : <a href="#" onClick={(e) => { e.preventDefault(); go(i); }} className="text-accent underline underline-offset-4">{t}</a>}
              </li>
            ))}
          </ol>
        </nav>
        <div>
          <button type="button" onClick={back} disabled={!history.length} className={`${demoButton} disabled:opacity-50`}>← Back</button>
          <p className="mt-3 text-sm text-ink-2">You are on <strong className="text-ink">{trail[depth]}</strong>.{depth < trail.length - 1 && <> <button type="button" onClick={() => go(trail.length - 1)} className="text-accent underline underline-offset-4">Open INV-1042 again</button></>}</p>
        </div>
      </div>
    </DemoFrame>
  );
}

const faqs = [
  { q: "When are reminders sent?", a: "Seven days before the due date, and three days after it if the invoice is still unpaid." },
  { q: "Can I change the currency?", a: "Yes, per invoice. The default comes from your account settings." },
  { q: "Who can see invoices?", a: "Everyone with the Finance role, and the owner of each invoice." },
];

/** An accordion groups several collapsible sections; an expandable reveals more of one. */
export function AccordionDemo() {
  const [open, setOpen] = useState<number | null>(0);
  const [more, setMore] = useState(false);
  const base = useId();
  return (
    <DemoFrame caption="Accordion: headings that each show or hide a section. Show more: one block of content, partly hidden.">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-3">Accordion</p>
          <div className="divide-y divide-line rounded-sm border border-line">
            {faqs.map((f, i) => (
              <div key={f.q}>
                <h3>
                  <button type="button" id={`${base}-h${i}`} aria-expanded={open === i} aria-controls={`${base}-r${i}`} onClick={() => setOpen(open === i ? null : i)} className="flex min-h-11 w-full items-center justify-between gap-2 px-3 text-left text-sm font-medium hover:bg-wash">
                    {f.q}
                    <ChevronDown aria-hidden className={`size-4 shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`} />
                  </button>
                </h3>
                <div id={`${base}-r${i}`} role="region" aria-labelledby={`${base}-h${i}`} hidden={open !== i} className="px-3 pb-3 text-sm text-ink-2">{f.a}</div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-3">Show more</p>
          <p className="text-sm">Harbour Logistics has been a customer since 2021. They pay most invoices within 20 days.{more && " Two invoices were paid late last year, both during their financial year end. Their finance contact prefers email reminders over phone calls."}</p>
          <button type="button" aria-expanded={more} onClick={() => setMore(!more)} className="mt-2 text-sm font-medium text-accent underline underline-offset-4">{more ? "Show less" : "Show more"}</button>
        </div>
      </div>
    </DemoFrame>
  );
}
