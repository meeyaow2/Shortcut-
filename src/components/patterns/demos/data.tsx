"use client";

import { Search } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { DemoFrame, VariantSwitch, demoButton, demoInput, money, sampleItems } from "../DemoKit";

type Item = (typeof sampleItems)[number];

function StatusTag({ status }: { status: string }) {
  const tone = status === "Overdue" ? "bg-danger-wash text-danger" : status === "Paid" ? "bg-ok-wash text-ok" : status === "Draft" ? "bg-wash text-ink-2" : "bg-accent-wash text-accent-strong";
  return <span className={`inline-flex rounded-sm px-1.5 py-0.5 text-xs font-medium ${tone}`}>{status}</span>;
}

function Table({ items, caption }: { items: Item[]; caption: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[26rem] text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-line-strong text-ink-2">
            <th scope="col" className="py-2 pr-3 font-medium">Invoice</th>
            <th scope="col" className="py-2 pr-3 font-medium">Customer</th>
            <th scope="col" className="py-2 pr-3 font-medium">Status</th>
            <th scope="col" className="py-2 text-right font-medium">Amount</th>
          </tr>
        </thead>
        <tbody>
          {items.map((it) => (
            <tr key={it.id} className="border-b border-line">
              <td className="py-2 pr-3 tabular-nums">{it.id}</td>
              <td className="py-2 pr-3">{it.name}</td>
              <td className="py-2 pr-3"><StatusTag status={it.status} /></td>
              <td className="py-2 text-right tabular-nums">{money(it.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The same five records as a table, cards and a list. */
export function CollectionDemo() {
  const [variant, setVariant] = useState<"table" | "cards" | "list">("table");
  return (
    <div>
      <VariantSwitch label="Show invoices as" value={variant} onChange={setVariant} options={[{ value: "table", label: "Table" }, { value: "cards", label: "Cards" }, { value: "list", label: "List" }]} />
      <DemoFrame caption={variant === "table" ? "Best for comparing values across records: the eye runs down a column." : variant === "cards" ? "Best for browsing items that are visual or unlike each other. Hard to compare amounts." : "Best for scanning names and acting on one item. Holds two or three facts per row."}>
        {variant === "table" && <Table items={sampleItems} caption="Invoices" />}
        {variant === "cards" && (
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))] gap-3">
            {sampleItems.map((it) => (
              <li key={it.id} className="rounded-md border border-line p-3">
                <p className="font-semibold">{it.name}</p>
                <p className="mt-1 text-sm text-ink-2">{it.id}</p>
                <div className="mt-3 flex items-center justify-between gap-2"><StatusTag status={it.status} /><span className="text-sm tabular-nums">{money(it.amount)}</span></div>
              </li>
            ))}
          </ul>
        )}
        {variant === "list" && (
          <ul className="divide-y divide-line">
            {sampleItems.map((it) => (
              <li key={it.id} className="flex items-center justify-between gap-3 py-2.5">
                <div><p className="font-medium">{it.name}</p><p className="text-sm text-ink-2">{it.id} · {it.owner}</p></div>
                <StatusTag status={it.status} />
              </li>
            ))}
          </ul>
        )}
      </DemoFrame>
    </div>
  );
}

const many = Array.from({ length: 23 }, (_, i) => ({ id: `INV-${1001 + i}`, name: ["Harbour Logistics", "Northwind Clinic", "Lumen Studio", "Kestrel Foods", "Orchid Rentals"][i % 5] }));
const PAGE = 5;

/** Numbered pages, a Load more button and infinite scroll over the same 23 records. */
export function PagingDemo() {
  const [variant, setVariant] = useState<"pages" | "more" | "infinite">("pages");
  const [page, setPage] = useState(0);
  const [shown, setShown] = useState(PAGE);
  const sentinel = useRef<HTMLLIElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const pages = Math.ceil(many.length / PAGE);

  useEffect(() => {
    if (variant !== "infinite" || !sentinel.current) return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) setShown((s) => Math.min(many.length, s + PAGE));
    }, { root: scroller.current });
    io.observe(sentinel.current);
    return () => io.disconnect();
  }, [variant, shown]);

  function change(v: typeof variant) {
    setVariant(v);
    setPage(0);
    setShown(PAGE);
  }

  const items = variant === "pages" ? many.slice(page * PAGE, page * PAGE + PAGE) : many.slice(0, shown);

  return (
    <div>
      <VariantSwitch label="Paging" value={variant} onChange={change} options={[{ value: "pages", label: "Pagination" }, { value: "more", label: "Load more" }, { value: "infinite", label: "Infinite scroll" }]} />
      <DemoFrame caption={variant === "pages" ? "People can say “it was on page 3” and the footer stays reachable." : variant === "more" ? "People choose when to load more. Their place is kept." : "Scroll inside the box: more rows load as you reach the end. Anything below the list becomes hard to reach."}>
        <div ref={scroller} className={variant === "infinite" ? "max-h-52 overflow-y-auto rounded-sm border border-line" : ""} tabIndex={variant === "infinite" ? 0 : undefined} aria-label={variant === "infinite" ? "Invoices, scrollable" : undefined} role={variant === "infinite" ? "region" : undefined}>
          <ul className="divide-y divide-line text-sm">
            {items.map((it) => <li key={it.id} className="flex justify-between gap-2 px-3 py-2"><span className="tabular-nums">{it.id}</span><span className="text-ink-2">{it.name}</span></li>)}
            {variant === "infinite" && shown < many.length && <li ref={sentinel} className="px-3 py-2 text-ink-3">Loading more…</li>}
          </ul>
        </div>
        <p className="mt-3 text-sm text-ink-2" role="status">Showing {variant === "pages" ? `${page * PAGE + 1}–${Math.min(many.length, page * PAGE + PAGE)}` : `1–${shown}`} of {many.length}</p>
        {variant === "pages" && (
          <nav aria-label="Pages" className="mt-2">
            <ul className="flex flex-wrap gap-1">
              <li><button type="button" onClick={() => setPage(page - 1)} disabled={page === 0} className={`${demoButton} disabled:opacity-50`}>Previous</button></li>
              {Array.from({ length: pages }, (_, i) => (
                <li key={i}><button type="button" onClick={() => setPage(i)} aria-current={page === i ? "page" : undefined} aria-label={`Page ${i + 1}`} className={`min-h-10 min-w-10 rounded-sm text-sm ${page === i ? "bg-ink font-semibold text-paper" : "border border-line-strong hover:border-ink"}`}>{i + 1}</button></li>
              ))}
              <li><button type="button" onClick={() => setPage(page + 1)} disabled={page === pages - 1} className={`${demoButton} disabled:opacity-50`}>Next</button></li>
            </ul>
          </nav>
        )}
        {variant === "more" && shown < many.length && <button type="button" onClick={() => setShown((s) => Math.min(many.length, s + PAGE))} className={`${demoButton} mt-2`}>Load 5 more</button>}
      </DemoFrame>
    </div>
  );
}

const statuses = ["Overdue", "Sent", "Paid", "Draft"];
const owners = ["Priya", "Wei Ling", "Arif", "Marcus"];

/** Search, inline dropdown filters and a filter panel over the same records. */
export function FiltersDemo() {
  const [variant, setVariant] = useState<"search" | "dropdowns" | "panel">("dropdowns");
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [owner, setOwner] = useState<string[]>([]);
  const [panel, setPanel] = useState(false);
  const id = useId();

  const results = useMemo(() => sampleItems.filter((it) =>
    (!q || `${it.id} ${it.name}`.toLowerCase().includes(q.toLowerCase())) &&
    (!status || it.status === status) &&
    (!owner.length || owner.includes(it.owner))), [q, status, owner]);

  const active = (status ? 1 : 0) + owner.length;
  function reset() { setQ(""); setStatus(""); setOwner([]); }

  const ownerChecks = (
    <fieldset>
      <legend className="mb-1 text-sm font-medium">Owner</legend>
      {owners.map((o) => (
        <label key={o} className="flex min-h-9 items-center gap-2 text-sm">
          <input type="checkbox" checked={owner.includes(o)} onChange={(e) => setOwner(e.target.checked ? [...owner, o] : owner.filter((x) => x !== o))} className="size-4 accent-[var(--color-ink)]" />{o}
        </label>
      ))}
    </fieldset>
  );
  const statusSelect = (
    <div>
      <label htmlFor={id + "s"} className="mb-1 block text-sm font-medium">Status</label>
      <select id={id + "s"} value={status} onChange={(e) => setStatus(e.target.value)} className={demoInput}>
        <option value="">Any status</option>
        {statuses.map((s) => <option key={s}>{s}</option>)}
      </select>
    </div>
  );

  return (
    <div>
      <VariantSwitch label="Narrow results with" value={variant} onChange={(v) => { reset(); setPanel(false); setVariant(v); }} options={[{ value: "search", label: "Search" }, { value: "dropdowns", label: "Dropdown filters" }, { value: "panel", label: "Filter panel" }]} />
      <DemoFrame caption={variant === "search" ? "Search suits people who know what they are looking for." : variant === "dropdowns" ? "A few inline filters suit two or three common attributes." : "A panel holds many filters without crowding the page. Show how many are on."}>
        <div className="mb-3 flex flex-wrap items-end gap-3">
          {variant === "search" && (
            <div className="relative w-full max-w-xs">
              <label htmlFor={id + "q"} className="mb-1 block text-sm font-medium">Search invoices</label>
              <Search aria-hidden className="absolute bottom-3 left-3 size-4 text-ink-3" />
              <input id={id + "q"} type="search" value={q} onChange={(e) => setQ(e.target.value)} className={`${demoInput} pl-9`} placeholder="e.g. Lumen" />
            </div>
          )}
          {variant === "dropdowns" && (
            <>
              <div className="w-40">{statusSelect}</div>
              <div className="w-40">
                <label htmlFor={id + "o"} className="mb-1 block text-sm font-medium">Owner</label>
                <select id={id + "o"} value={owner[0] ?? ""} onChange={(e) => setOwner(e.target.value ? [e.target.value] : [])} className={demoInput}>
                  <option value="">Anyone</option>
                  {owners.map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>
            </>
          )}
          {variant === "panel" && <button type="button" aria-expanded={panel} aria-controls={id + "p"} onClick={() => setPanel(!panel)} className={demoButton}>Filters{active ? ` (${active})` : ""}</button>}
          {(active > 0 || q) && <button type="button" onClick={reset} className="min-h-10 text-sm font-medium text-accent underline underline-offset-4">Clear all</button>}
        </div>
        <div className={variant === "panel" && panel ? "grid gap-4 sm:grid-cols-[11rem_1fr]" : ""}>
          {variant === "panel" && panel && (
            <div id={id + "p"} className="flex flex-col gap-3 rounded-sm border border-line p-3">{statusSelect}{ownerChecks}</div>
          )}
          <div>
            <p role="status" className="mb-2 text-sm text-ink-2">{results.length} of {sampleItems.length} invoices</p>
            {results.length ? (
              <ul className="divide-y divide-line text-sm">
                {results.map((it) => <li key={it.id} className="flex items-center justify-between gap-2 py-2"><span>{it.name} <span className="text-ink-3">· {it.owner}</span></span><StatusTag status={it.status} /></li>)}
              </ul>
            ) : (
              <p className="rounded-sm border border-dashed border-line-strong p-4 text-sm">No invoices match. <button type="button" onClick={reset} className="font-medium text-accent underline underline-offset-4">Clear filters</button></p>
            )}
          </div>
        </div>
      </DemoFrame>
    </div>
  );
}

const monthly = [
  { m: "Jul", v: 6200 }, { m: "Aug", v: 7100 }, { m: "Sep", v: 5400 }, { m: "Oct", v: 8900 }, { m: "Nov", v: 8100 }, { m: "Dec", v: 8670 },
];

/** A chart shows the shape; a table gives exact values. Offer both for anything that matters. */
export function ChartDemo() {
  const [variant, setVariant] = useState<"chart" | "table">("chart");
  const max = Math.max(...monthly.map((d) => d.v));
  return (
    <div>
      <VariantSwitch label="Show revenue as" value={variant} onChange={setVariant} options={[{ value: "chart", label: "Chart" }, { value: "table", label: "Table" }]} />
      <DemoFrame caption={variant === "chart" ? "The trend and the dip in September are visible at a glance. Exact values are harder to read." : "Exact values, easy to copy and read with a screen reader. The trend takes more effort to see."}>
        {variant === "chart" ? (
          <figure>
            <figcaption className="mb-3 text-sm font-semibold">Revenue by month, July to December</figcaption>
            <div className="flex h-40 items-end gap-2 border-b border-l border-line-strong pl-2" role="img" aria-label={`Bar chart. ${monthly.map((d) => `${d.m} ${money(d.v)}`).join(", ")}. Highest in October.`}>
              {monthly.map((d) => (
                <div key={d.m} className="flex h-full flex-1 flex-col justify-end">
                  <div className="rounded-t-sm bg-accent" style={{ height: `${(d.v / max) * 100}%` }} />
                </div>
              ))}
            </div>
            <div aria-hidden className="flex gap-2 pl-2 pt-1 text-xs text-ink-2">{monthly.map((d) => <span key={d.m} className="flex-1 text-center">{d.m}</span>)}</div>
          </figure>
        ) : (
          <table className="w-full max-w-xs text-sm">
            <caption className="mb-2 text-left font-semibold">Revenue by month, July to December</caption>
            <thead><tr className="border-b border-line-strong text-ink-2"><th scope="col" className="py-1.5 text-left font-medium">Month</th><th scope="col" className="py-1.5 text-right font-medium">Revenue</th></tr></thead>
            <tbody>{monthly.map((d) => <tr key={d.m} className="border-b border-line"><th scope="row" className="py-1.5 text-left font-normal">{d.m}</th><td className="py-1.5 text-right tabular-nums">{money(d.v)}</td></tr>)}</tbody>
          </table>
        )}
      </DemoFrame>
    </div>
  );
}

/** A list with a detail pane beside it; stacks on narrow screens. */
export function MasterDetailDemo() {
  const [sel, setSel] = useState(sampleItems[0].id);
  const [showDetail, setShowDetail] = useState(false);
  const item = sampleItems.find((i) => i.id === sel)!;
  return (
    <DemoFrame caption="Pick an invoice: the detail updates beside the list. On a narrow screen the list and detail become two views with a Back link.">
      <div className="@container">
        <div className="grid gap-3 @md:grid-cols-[12rem_1fr]">
          <ul className={`divide-y divide-line rounded-sm border border-line text-sm ${showDetail ? "hidden @md:block" : ""}`} aria-label="Invoices">
            {sampleItems.map((it) => (
              <li key={it.id}>
                <button type="button" aria-current={sel === it.id ? "true" : undefined} onClick={() => { setSel(it.id); setShowDetail(true); }} className={`flex min-h-11 w-full flex-col items-start justify-center px-3 py-1.5 text-left ${sel === it.id ? "bg-accent-wash" : "hover:bg-wash"}`}>
                  <span className="font-medium">{it.name}</span><span className="text-xs text-ink-2">{it.id}</span>
                </button>
              </li>
            ))}
          </ul>
          <section aria-label="Invoice detail" className={`rounded-sm border border-line p-3 ${showDetail ? "" : "hidden @md:block"}`}>
            <button type="button" onClick={() => setShowDetail(false)} className="mb-2 text-sm font-medium text-accent underline underline-offset-4 @md:hidden">← All invoices</button>
            <h4 className="font-semibold">{item.name}</h4>
            <p className="text-sm text-ink-2">{item.id} · owned by {item.owner}</p>
            <p className="mt-3 text-2xl font-semibold tabular-nums">{money(item.amount)}</p>
            <div className="mt-2"><StatusTag status={item.status} /></div>
          </section>
        </div>
      </div>
    </DemoFrame>
  );
}
