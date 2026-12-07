"use client";

import { useId, useState } from "react";
import { Panel, labelClass } from "./ToolKit";

const widths = [
  { px: 320, label: "320 · small phone, and the WCAG reflow width" },
  { px: 375, label: "375 · common phone" },
  { px: 390, label: "390 · common phone" },
  { px: 768, label: "768 · tablet portrait" },
  { px: 1024, label: "1024 · tablet landscape, small laptop" },
  { px: 1280, label: "1280 · laptop" },
  { px: 1440, label: "1440 · desktop" },
  { px: 1920, label: "1920 · large desktop" },
];

type Layout = "dashboard" | "form" | "article" | "table";

/** Example layouts built with container queries, so they respond to the frame width, not the window. */
function Example({ layout }: { layout: Layout }) {
  if (layout === "form")
    return (
      <div className="@container p-4">
        <div className="mx-auto max-w-[36rem]">
          <p className="text-[18px] font-semibold">Billing details</p>
          <div className="mt-3 grid gap-3 @[34rem]:grid-cols-2">
            {["First name", "Last name", "Email address", "Phone number"].map((l) => (
              <div key={l}><div className="text-[12px] font-medium">{l}</div><div className="mt-1 h-9 rounded-[3px] border border-line-strong" /></div>
            ))}
            <div className="@[34rem]:col-span-2"><div className="text-[12px] font-medium">Address</div><div className="mt-1 h-9 rounded-[3px] border border-line-strong" /></div>
          </div>
          <div className="mt-4 flex flex-col gap-2 @[28rem]:flex-row-reverse @[28rem]:justify-start">
            <div className="flex h-10 items-center justify-center rounded-[3px] bg-ink px-4 text-[13px] text-paper">Save details</div>
            <div className="flex h-10 items-center justify-center rounded-[3px] border border-line-strong px-4 text-[13px]">Cancel</div>
          </div>
        </div>
      </div>
    );
  if (layout === "article")
    return (
      <div className="@container p-4">
        <div className="grid gap-6 @[60rem]:grid-cols-[1fr_14rem]">
          <div className="mx-auto max-w-[40rem]">
            <p className="text-[22px] font-semibold leading-tight @[40rem]:text-[30px]">Designing forms people finish</p>
            <p className="mt-2 text-[14px] text-ink-2">Long lines are hard to read, so the text column stops growing at around 65 characters, even on wide screens.</p>
            {[0, 1, 2].map((i) => <div key={i} className="mt-3 space-y-1.5">{[100, 96, 90, 70].map((w) => <div key={w} className="h-2 rounded bg-line" style={{ width: `${w}%` }} />)}</div>)}
          </div>
          <div className="hidden rounded-[4px] border border-line p-3 @[60rem]:block"><p className="text-[12px] font-semibold">On this page</p>{[0, 1, 2, 3].map((i) => <div key={i} className="mt-2 h-2 w-3/4 rounded bg-line" />)}</div>
        </div>
      </div>
    );
  if (layout === "table")
    return (
      <div className="@container p-4">
        <p className="text-[16px] font-semibold">Invoices</p>
        <div className="mt-2 hidden @[40rem]:block">
          <div className="grid grid-cols-[1fr_1.5fr_1fr_1fr] gap-2 border-b border-line-strong py-1.5 text-[12px] font-semibold"><span>Invoice</span><span>Customer</span><span>Status</span><span className="text-right">Amount</span></div>
          {[1, 2, 3, 4].map((r) => <div key={r} className="grid grid-cols-[1fr_1.5fr_1fr_1fr] gap-2 border-b border-line py-2 text-[12px]"><span>INV-104{r}</span><span>Customer {r}</span><span>Paid</span><span className="text-right">S$1,{r}00</span></div>)}
        </div>
        <div className="mt-2 space-y-2 @[40rem]:hidden">
          {[1, 2, 3].map((r) => <div key={r} className="rounded-[4px] border border-line p-2.5 text-[12px]"><div className="flex justify-between font-semibold"><span>Customer {r}</span><span>S$1,{r}00</span></div><div className="mt-1 text-ink-2">INV-104{r} · Paid</div></div>)}
          <p className="text-[11px] text-ink-3">Below about 640 px, rows become cards.</p>
        </div>
      </div>
    );
  return (
    <div className="@container">
      <div className="flex">
        <div className="hidden w-40 shrink-0 border-r border-line bg-wash p-3 @[64rem]:block">{["Overview", "Invoices", "Customers", "Reports"].map((n) => <div key={n} className="py-1 text-[12px]">{n}</div>)}</div>
        <div className="min-w-0 flex-1 p-4">
          <div className="flex items-center justify-between"><p className="text-[16px] font-semibold">Overview</p><div className="rounded-[3px] border border-line-strong px-2 py-1 text-[11px] @[64rem]:hidden">Menu</div></div>
          <div className="mt-3 grid grid-cols-1 gap-2 @[30rem]:grid-cols-2 @[56rem]:grid-cols-4">
            {["Revenue", "Overdue", "Paid", "Drafts"].map((k) => <div key={k} className="rounded-[4px] border border-line p-2.5"><div className="text-[11px] text-ink-2">{k}</div><div className="text-[18px] font-semibold">S$8,670</div></div>)}
          </div>
          <div className="mt-3 grid gap-2 @[56rem]:grid-cols-[2fr_1fr]">
            <div className="h-28 rounded-[4px] border border-line bg-[linear-gradient(to_top,var(--color-accent-wash)_40%,transparent_40%)]" />
            <div className="h-28 rounded-[4px] border border-line" />
          </div>
        </div>
      </div>
    </div>
  );
}

const checklist = [
  "Nothing scrolls sideways at 320 px, except tables and maps that need two dimensions",
  "Text can be zoomed to 200% without being cut off",
  "Line length stays readable on wide screens (roughly 45 to 75 characters)",
  "Navigation changes form before it overflows, not at a device size",
  "Touch targets stay large enough on phone layouts",
  "Images and media scale without distortion",
  "Content order still makes sense when columns stack",
  "Nothing important is hidden only because the screen is small",
];

export function ResponsivePreviewTool() {
  const [layout, setLayout] = useState<Layout>("dashboard");
  const [selected, setSelected] = useState<number[]>([320, 390, 768, 1280]);
  const [checked, setChecked] = useState<number[]>([]);
  const [customWidth, setCustomWidth] = useState("");
  const id = useId();
  const PREVIEW = 300;

  return (
    <div className="flex flex-col gap-6">
      <Panel title="Choose a layout and widths">
        <div className="flex flex-wrap gap-6">
          <div>
            <label htmlFor={id + "l"} className={labelClass}>Example layout</label>
            <select id={id + "l"} value={layout} onChange={(e) => setLayout(e.target.value as Layout)} className="mt-1 h-11 rounded-sm border border-line-strong px-3 focus:border-ink">
              <option value="dashboard">Dashboard</option>
              <option value="form">Form</option>
              <option value="article">Article</option>
              <option value="table">Data table</option>
            </select>
          </div>
          <fieldset>
            <legend className={labelClass}>Widths</legend>
            <div className="mt-1 grid gap-x-6 sm:grid-cols-2">
              {widths.map((w) => (
                <label key={w.px} className="flex min-h-9 items-center gap-2 text-sm">
                  <input type="checkbox" checked={selected.includes(w.px)} onChange={(e) => setSelected(e.target.checked ? [...selected, w.px].sort((a, b) => a - b) : selected.filter((x) => x !== w.px))} className="size-4 accent-ink" />
                  {w.label}
                </label>
              ))}
            </div>
          </fieldset>
          <form onSubmit={(e) => { e.preventDefault(); const n = Math.round(Number(customWidth)); if (n >= 240 && n <= 2560 && !selected.includes(n)) setSelected([...selected, n].sort((a, b) => a - b)); setCustomWidth(""); }} className="flex items-end gap-2">
            <div>
              <label htmlFor={id + "w"} className={labelClass}>Add a width (240 to 2560 px)</label>
              <input id={id + "w"} type="number" min={240} max={2560} value={customWidth} onChange={(e) => setCustomWidth(e.target.value)} className="mt-1 h-11 w-32 rounded-sm border border-line-strong px-3 focus:border-ink" />
            </div>
            <button className="h-11 rounded-sm border border-line-strong px-4 font-medium hover:border-ink">Add</button>
          </form>
        </div>
        {selected.some((px) => !widths.some((w) => w.px === px)) && (
          <p className="mt-3 text-sm">Custom widths: {selected.filter((px) => !widths.some((w) => w.px === px)).map((px) => <button key={px} type="button" onClick={() => setSelected(selected.filter((x) => x !== px))} className="ml-2 inline-flex min-h-9 items-center rounded-sm border border-line-strong px-2 hover:border-ink" aria-label={`Remove ${px} px`}>{px} px ×</button>)}</p>
        )}
        <p className="mt-3 text-sm text-ink-3">This tool previews example layouts only. It cannot load your own site: most websites block being shown inside another site, and a browser cannot inspect pages from another domain.</p>
      </Panel>

      {selected.length === 0 ? (
        <p className="rounded-md border border-dashed border-line-strong p-6 text-center text-ink-2">Choose at least one width to preview.</p>
      ) : (
        <div className="flex gap-6 overflow-x-auto pb-2" role="region" aria-label="Previews, scroll sideways for more" tabIndex={0}>
          {selected.map((px) => {
            const scale = Math.min(1, PREVIEW / px);
            const frameH = 360;
            return (
              <figure key={px} className="shrink-0">
                <figcaption className="mb-1 text-sm font-semibold">{px} px <span className="font-normal text-ink-3">{scale < 1 ? `shown at ${Math.round(scale * 100)}%` : "actual size"}</span></figcaption>
                <div className="overflow-hidden rounded-md border border-line-strong bg-paper" style={{ width: px * scale, height: frameH * scale + 8 }}>
                  <div aria-hidden style={{ width: px, height: frameH, transform: `scale(${scale})`, transformOrigin: "top left" }} className="overflow-hidden">
                    <Example layout={layout} />
                  </div>
                </div>
              </figure>
            );
          })}
        </div>
      )}
      <p className="-mt-3 text-sm text-ink-2">Each preview is drawn at its real width, then scaled down to fit. The layouts use container queries, so they respond to the frame, as your design should respond to the screen.</p>

      <Panel title="Reflow checklist">
        <ul className="space-y-1">
          {checklist.map((c, i) => (
            <li key={c}>
              <label className="flex min-h-10 items-start gap-3 py-1">
                <input type="checkbox" checked={checked.includes(i)} onChange={(e) => setChecked(e.target.checked ? [...checked, i] : checked.filter((x) => x !== i))} className="mt-1 size-4 shrink-0 accent-ok" />
                <span>{c}</span>
              </label>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-sm text-ink-3">The 320 px reflow requirement is WCAG 2.2 SC 1.4.10. The rest is Shortcut&apos;s craft guidance.</p>
      </Panel>
    </div>
  );
}
