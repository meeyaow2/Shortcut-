"use client";

import { Check, Lock, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState, type ComponentType } from "react";
import { demos as patternDemos } from "@/components/patterns/Demos";
import { DemoFrame, VariantSwitch, demoButton, demoInput, demoPrimary, money, sampleItems } from "@/components/patterns/DemoKit";

const rows = [
  ...sampleItems,
  { id: "INV-1047", name: "Tembusu Partners", owner: "Wei Ling", status: "Sent", amount: 1575 },
  { id: "INV-1048", name: "Cobalt Repairs", owner: "Arif", status: "Overdue", amount: 640 },
  { id: "INV-1049", name: "Saffron Kitchens", owner: "Marcus", status: "Paid", amount: 2280 },
];

/** The same table at three densities. */
function DensityDemo() {
  const [density, setDensity] = useState<"compact" | "default" | "comfortable">("default");
  const [sort, setSort] = useState<"asc" | "desc">("desc");
  const pad = { compact: "py-1", default: "py-2", comfortable: "py-3.5" }[density];
  const sorted = [...rows].sort((a, b) => (sort === "asc" ? a.amount - b.amount : b.amount - a.amount));
  return (
    <div>
      <VariantSwitch label="Row density" value={density} onChange={setDensity} options={[{ value: "compact", label: "Compact" }, { value: "default", label: "Default" }, { value: "comfortable", label: "Comfortable" }]} />
      <DemoFrame caption="The invoice column stays in view when the table scrolls sideways. Amounts are right-aligned with tabular figures.">
        <p className="mb-2 text-sm text-ink-2">{rows.length} invoices, sorted by amount ({sort === "asc" ? "lowest first" : "highest first"})</p>
        <div role="region" aria-label="Invoices table" tabIndex={0} className="max-h-72 overflow-auto rounded-sm border border-line focus-visible:outline-2 focus-visible:outline-accent">
          <table className="w-full min-w-[34rem] border-collapse text-sm">
            <thead className="sticky top-0 z-10 bg-wash">
              <tr>
                <th scope="col" className="sticky left-0 bg-wash px-3 py-2 text-left font-semibold">Invoice</th>
                <th scope="col" className="px-3 py-2 text-left font-semibold">Customer</th>
                <th scope="col" className="px-3 py-2 text-left font-semibold">Owner</th>
                <th scope="col" className="px-3 py-2 text-left font-semibold">Status</th>
                <th scope="col" aria-sort={sort === "asc" ? "ascending" : "descending"} className="px-3 py-1 text-right font-semibold">
                  <button type="button" onClick={() => setSort(sort === "asc" ? "desc" : "asc")} className="inline-flex min-h-8 items-center gap-1 rounded-sm px-1 hover:bg-paper">
                    Amount (S$) <span aria-hidden>{sort === "asc" ? "↑" : "↓"}</span>
                  </button>
                </th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((r) => (
                <tr key={r.id} className="border-t border-line">
                  <th scope="row" className={`sticky left-0 bg-paper px-3 text-left font-medium ${pad}`}>{r.id}</th>
                  <td className={`px-3 ${pad}`}>{r.name}</td>
                  <td className={`px-3 ${pad}`}>{r.owner}</td>
                  <td className={`px-3 ${pad}`}>{r.status}</td>
                  <td className={`px-3 text-right tabular-nums ${pad}`}>{r.amount.toLocaleString("en-SG")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DemoFrame>
    </div>
  );
}

/** Three ways to handle an action a role cannot take. */
function PermissionsDemo() {
  const [role, setRole] = useState<"admin" | "member">("member");
  const [approach, setApproach] = useState<"hide" | "explain" | "request">("explain");
  const [msg, setMsg] = useState("");
  const isAdmin = role === "admin";
  return (
    <div>
      <VariantSwitch label="Signed in as" value={role} onChange={(v) => { setRole(v); setMsg(""); }} options={[{ value: "member", label: "Team member" }, { value: "admin", label: "Finance admin" }]} />
      <VariantSwitch label="When the action is not allowed" value={approach} onChange={(v) => { setApproach(v); setMsg(""); }} options={[{ value: "hide", label: "Hide it" }, { value: "explain", label: "Explain it" }, { value: "request", label: "Request approval" }]} />
      <DemoFrame caption={isAdmin ? "Admins see the action as normal." : approach === "hide" ? "Clean, but the member never learns refunds exist or who can issue them." : approach === "explain" ? "The button stays focusable and explains the restriction and who can help." : "No dead end: the member can ask, and an admin approves."}>
        <h3 className="font-semibold">INV-1043 · Northwind Clinic</h3>
        <p className="mt-1 text-sm text-ink-2">Paid, {money(860)}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className={demoButton}>Download receipt</button>
          {isAdmin ? (
            <button type="button" className={demoPrimary} onClick={() => setMsg("Refund issued (example).")}>Issue refund</button>
          ) : approach === "explain" ? (
            <button type="button" aria-describedby="refund-why" className={`${demoButton} text-ink-2`} onClick={() => setMsg("Only finance admins can issue refunds. Ask Priya or another finance admin.")}>
              <Lock aria-hidden className="size-4" /> Issue refund
            </button>
          ) : approach === "request" ? (
            <button type="button" className={demoButton} onClick={() => setMsg("Refund request sent to finance admins. You will be notified when it is approved.")}>Request refund</button>
          ) : null}
        </div>
        {!isAdmin && approach === "explain" && <p id="refund-why" className="mt-2 text-sm text-ink-2">Finance admins only.</p>}
        <p role="status" className="mt-3 min-h-6 text-sm font-medium">{msg}</p>
      </DemoFrame>
    </div>
  );
}

type Step = { label: string; who: string };
const approvalSteps: Step[] = [
  { label: "Submitted", who: "Arif" },
  { label: "Manager review", who: "Wei Ling" },
  { label: "Finance approval", who: "Priya" },
  { label: "Paid", who: "Finance system" },
];

/** A request moving through approval, with history. */
function ApprovalDemo() {
  const [current, setCurrent] = useState(1);
  const [outcome, setOutcome] = useState<"" | "returned" | "rejected">("");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [history, setHistory] = useState<string[]>(["Arif submitted the request, 3 Dec, 09:14"]);
  const done = current >= approvalSteps.length - 1 || outcome !== "";

  function act(kind: "approve" | "return" | "reject") {
    const step = approvalSteps[current];
    if (kind !== "approve" && !reason.trim()) {
      setError(`Enter a reason so ${approvalSteps[0].who} knows what to change.`);
      return;
    }
    setError("");
    if (kind === "approve") {
      setHistory((h) => [...h, `${step.who} approved at ${step.label.toLowerCase()}`]);
      setCurrent(current + 1);
    } else {
      setHistory((h) => [...h, `${step.who} ${kind === "return" ? "returned it for changes" : "rejected it"}: “${reason.trim()}”`]);
      setOutcome(kind === "return" ? "returned" : "rejected");
    }
    setReason("");
  }

  function reset() {
    setCurrent(1); setOutcome(""); setReason(""); setError(""); setHistory(["Arif submitted the request, 3 Dec, 09:14"]);
  }

  return (
    <DemoFrame caption="Every step is named in plain language, the current owner is visible, and returning or rejecting needs a reason.">
      <h3 className="font-semibold">Equipment purchase, {money(1850)}</h3>
      <ol className="mt-3 grid gap-2 sm:grid-cols-4">
        {approvalSteps.map((s, i) => {
          const state = i < current ? "done" : i === current && !outcome ? "current" : i === current && outcome ? outcome : "upcoming";
          return (
            <li key={s.label} aria-current={state === "current" ? "step" : undefined} className={`rounded-sm border p-2 text-sm ${state === "current" ? "border-ink" : "border-line"}`}>
              <span className="block font-medium">{s.label}</span>
              <span className="block text-ink-2">{s.who}</span>
              <span className="mt-1 block text-xs font-semibold uppercase tracking-wide text-ink-3">
                {state === "done" ? "Done" : state === "current" ? "With them now" : state === "returned" ? "Returned" : state === "rejected" ? "Rejected" : "Not started"}
              </span>
            </li>
          );
        })}
      </ol>
      {!done ? (
        <div className="mt-4">
          <p className="text-sm">You are <strong>{approvalSteps[current].who}</strong>. Your decision:</p>
          <label htmlFor="approval-reason" className="mt-2 block text-sm font-medium">Reason (needed to return or reject)</label>
          <input id="approval-reason" value={reason} onChange={(e) => setReason(e.target.value)} aria-invalid={!!error} aria-describedby={error ? "approval-error" : undefined} className={`${demoInput} mt-1 max-w-md`} />
          {error && <p id="approval-error" className="mt-1 text-sm font-medium text-danger">{error}</p>}
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className={demoPrimary} onClick={() => act("approve")}>Approve</button>
            <button type="button" className={demoButton} onClick={() => act("return")}>Return for changes</button>
            <button type="button" className={demoButton} onClick={() => act("reject")}>Reject</button>
          </div>
        </div>
      ) : (
        <button type="button" className={`${demoButton} mt-4`} onClick={reset}><RotateCcw aria-hidden className="size-4" /> Start again</button>
      )}
      <h4 className="mt-4 text-sm font-semibold">History</h4>
      <div role="log" aria-label="Request history"><ol className="mt-1 list-decimal space-y-0.5 pl-5 text-sm text-ink-2">{history.map((h) => <li key={h}>{h}</li>)}</ol></div>
    </DemoFrame>
  );
}

const auditEntries = [
  { who: "Wei Ling", action: "Edited", when: "4 Dec 2026, 16:42 SGT", text: "changed the amount from S$860 to S$960" },
  { who: "Arif", action: "Commented", when: "4 Dec 2026, 11:05 SGT", text: "added a comment: “Customer asked for a breakdown.”" },
  { who: "Priya", action: "Edited", when: "3 Dec 2026, 14:20 SGT", text: "changed the due date from 10 Dec to 17 Dec" },
  { who: "Wei Ling", action: "Created", when: "2 Dec 2026, 09:31 SGT", text: "created the invoice" },
];

/** An activity log with filtering, and version restore. */
function AuditDemo() {
  const [who, setWho] = useState("Everyone");
  const [restored, setRestored] = useState(false);
  const people = ["Everyone", ...Array.from(new Set(auditEntries.map((e) => e.who)))];
  const list = [
    ...(restored ? [{ who: "You", action: "Restored", when: "Just now", text: "restored the version from 3 Dec, 14:20 (amount S$860). This is saved as a new version; nothing was deleted." }] : []),
    ...auditEntries,
  ].filter((e) => who === "Everyone" || e.who === who);
  return (
    <DemoFrame caption="Entries read as sentences, with exact times and time zone. Restoring adds a new entry instead of rewriting history.">
      <div className="flex flex-wrap items-end gap-3">
        <div>
          <label htmlFor="audit-who" className="block text-sm font-medium">Show changes by</label>
          <select id="audit-who" value={who} onChange={(e) => setWho(e.target.value)} className={`${demoInput} mt-1 w-48`}>
            {people.map((p) => <option key={p}>{p}</option>)}
          </select>
        </div>
        <button type="button" disabled={restored} onClick={() => setRestored(true)} className={`${demoButton} disabled:cursor-not-allowed disabled:opacity-60`}>
          <RotateCcw aria-hidden className="size-4" /> Restore version from 3 Dec
        </button>
      </div>
      <p role="status" className="mt-3 text-sm text-ink-2">{list.length} {list.length === 1 ? "entry" : "entries"}</p>
      <ol className="mt-2 divide-y divide-line border-y border-line">
        {list.map((e) => (
          <li key={e.when + e.text} className="py-2 text-sm">
            <span className="font-medium">{e.who}</span> {e.text}
            <span className="block text-ink-3">{e.action} · {e.when}</span>
          </li>
        ))}
      </ol>
    </DemoFrame>
  );
}

/** Two versions of a clause with marked differences. */
function CompareDemo() {
  const [view, setView] = useState<"inline" | "side">("inline");
  return (
    <div>
      <VariantSwitch label="Comparison view" value={view} onChange={setView} options={[{ value: "inline", label: "Inline" }, { value: "side", label: "Side by side" }]} />
      <DemoFrame caption="Insertions are underlined and labelled, deletions struck through and labelled, so the difference does not rely on colour.">
        {view === "inline" ? (
          <p className="leading-relaxed">
            Payment is due within <del className="bg-danger-wash decoration-2"><span className="sr-only">Removed: </span>30</del> <ins className="bg-accent-wash underline decoration-2 underline-offset-2"><span className="sr-only">Added: </span>14</ins> days of the invoice date. Late payments incur a fee of <del className="bg-danger-wash decoration-2"><span className="sr-only">Removed: </span>2%</del> <ins className="bg-accent-wash underline decoration-2 underline-offset-2"><span className="sr-only">Added: </span>1.5%</ins> per month<ins className="bg-accent-wash underline decoration-2 underline-offset-2"><span className="sr-only">Added: </span>, capped at S$500</ins>.
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-sm border border-line p-3">
              <h3 className="text-sm font-semibold">Version 2 (current)</h3>
              <p className="mt-1 leading-relaxed">Payment is due within <del className="bg-danger-wash"><span className="sr-only">Removed: </span>30</del> days of the invoice date. Late payments incur a fee of <del className="bg-danger-wash"><span className="sr-only">Removed: </span>2%</del> per month.</p>
            </div>
            <div className="rounded-sm border border-line p-3">
              <h3 className="text-sm font-semibold">Version 3 (proposed)</h3>
              <p className="mt-1 leading-relaxed">Payment is due within <ins className="bg-accent-wash underline"><span className="sr-only">Added: </span>14</ins> days of the invoice date. Late payments incur a fee of <ins className="bg-accent-wash underline"><span className="sr-only">Added: </span>1.5%</ins> per month<ins className="bg-accent-wash underline"><span className="sr-only">Added: </span>, capped at S$500</ins>.</p>
            </div>
          </div>
        )}
        <p className="mt-3 text-sm text-ink-2">3 changes: 2 replacements, 1 addition.</p>
      </DemoFrame>
    </div>
  );
}

/** A background job with progress, completion and partial failure. */
function JobsDemo() {
  const total = 5000;
  const [done, setDone] = useState(0);
  const [running, setRunning] = useState(false);
  const [note, setNote] = useState("");
  const [typed, setTyped] = useState("");
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);

  function start() {
    setDone(0);
    setNote("Import started. You can keep working; we will tell you when it finishes.");
    setRunning(true);
    let count = 0;
    timer.current = setInterval(() => {
      count = Math.min(total, count + 500);
      setDone(count);
      if (count >= total) {
        if (timer.current) clearInterval(timer.current);
        setRunning(false);
        setNote("Import finished: 4,988 rows imported, 12 rows could not be imported because the postal code is missing.");
      }
    }, 400);
  }

  return (
    <DemoFrame caption="Progress is a real count. The form stays usable while the import runs, and the result is announced without moving focus.">
      <div className="grid gap-4 md:grid-cols-[1fr_16rem]">
        <div>
          <label htmlFor="job-notes" className="block text-sm font-medium">Keep working: meeting notes</label>
          <textarea id="job-notes" rows={4} value={typed} onChange={(e) => setTyped(e.target.value)} className="mt-1 w-full rounded-sm border border-line-strong p-2" />
        </div>
        <div className="rounded-sm border border-line p-3">
          <h3 className="text-sm font-semibold">Customer import</h3>
          {running || done > 0 ? (
            <>
              <progress max={total} value={done} aria-label="Import progress" className="mt-2 h-2 w-full accent-[var(--color-ink)]" />
              <p className="mt-1 text-sm text-ink-2 tabular-nums">{done.toLocaleString("en-SG")} of {total.toLocaleString("en-SG")} rows</p>
            </>
          ) : (
            <p className="mt-1 text-sm text-ink-2">customers.csv, 5,000 rows</p>
          )}
          <button type="button" disabled={running} onClick={start} className={`${demoPrimary} mt-3 disabled:cursor-not-allowed disabled:opacity-60`}>{done >= total ? "Import again" : "Start import"}</button>
          {done >= total && !running && <button type="button" className={`${demoButton} mt-2`}>Download 12 failed rows</button>}
        </div>
      </div>
      <p role="status" className="mt-3 min-h-6 text-sm font-medium">{note}</p>
    </DemoFrame>
  );
}

const defaults = { sso: false, approvals: true, retention: "7 years" };

/** Admin settings with an unsaved-changes summary. */
function ConfigDemo() {
  const [saved, setSaved] = useState(defaults);
  const [draft, setDraft] = useState(defaults);
  const [msg, setMsg] = useState("");
  const changes = [
    draft.sso !== saved.sso && `Single sign-on: ${draft.sso ? "required" : "optional"} for all 240 members`,
    draft.approvals !== saved.approvals && `Purchase approvals: ${draft.approvals ? "on" : "off"} for all teams`,
    draft.retention !== saved.retention && `Record retention: ${saved.retention} → ${draft.retention}`,
  ].filter(Boolean) as string[];
  return (
    <DemoFrame caption="Each setting says what it changes and who it affects. Changes are summarised before they apply.">
      <fieldset>
        <legend className="font-semibold">Security and records</legend>
        <div className="mt-3 space-y-4">
          <div className="flex items-start gap-3">
            <input id="cfg-sso" type="checkbox" checked={draft.sso} onChange={(e) => { setDraft({ ...draft, sso: e.target.checked }); setMsg(""); }} aria-describedby="cfg-sso-help" className="mt-1 size-5" />
            <div><label htmlFor="cfg-sso" className="font-medium">Require single sign-on</label><p id="cfg-sso-help" className="text-sm text-ink-2">Members can only sign in through your identity provider. Affects all 240 members.</p></div>
          </div>
          <div className="flex items-start gap-3">
            <input id="cfg-approvals" type="checkbox" checked={draft.approvals} onChange={(e) => { setDraft({ ...draft, approvals: e.target.checked }); setMsg(""); }} aria-describedby="cfg-approvals-help" className="mt-1 size-5" />
            <div><label htmlFor="cfg-approvals" className="font-medium">Purchase approvals</label><p id="cfg-approvals-help" className="text-sm text-ink-2">Purchases over S$1,000 need a manager’s approval.</p></div>
          </div>
          <div>
            <label htmlFor="cfg-retention" className="font-medium">Keep records for</label>
            <p id="cfg-retention-help" className="text-sm text-ink-2">Records older than this are deleted permanently. Check your legal obligations before shortening.</p>
            <select id="cfg-retention" aria-describedby="cfg-retention-help" value={draft.retention} onChange={(e) => { setDraft({ ...draft, retention: e.target.value }); setMsg(""); }} className={`${demoInput} mt-1 w-40`}>
              {["1 year", "3 years", "7 years"].map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
        </div>
      </fieldset>
      {changes.length > 0 && (
        <div className="mt-4 rounded-sm border border-ink p-3">
          <h3 className="text-sm font-semibold">{changes.length} unsaved {changes.length === 1 ? "change" : "changes"}</h3>
          <ul className="mt-1 list-disc pl-5 text-sm">{changes.map((c) => <li key={c}>{c}</li>)}</ul>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className={demoPrimary} onClick={() => { setSaved(draft); setMsg(`Saved ${changes.length} ${changes.length === 1 ? "change" : "changes"}. Logged in the audit trail.`); }}><Check aria-hidden className="size-4" /> Save changes</button>
            <button type="button" className={demoButton} onClick={() => setDraft(saved)}>Discard</button>
          </div>
        </div>
      )}
      <p role="status" className="mt-3 min-h-6 text-sm font-medium">{msg}</p>
    </DemoFrame>
  );
}

const enterpriseDemos: Record<string, ComponentType> = {
  density: DensityDemo,
  permissions: PermissionsDemo,
  approval: ApprovalDemo,
  audit: AuditDemo,
  compare: CompareDemo,
  jobs: JobsDemo,
  config: ConfigDemo,
};

/** An enterprise example, falling back to the Pattern Library's demos. */
export function EnterpriseDemo({ demo }: { demo: string }) {
  const Demo = enterpriseDemos[demo] ?? patternDemos[demo];
  return Demo ? <Demo /> : null;
}
