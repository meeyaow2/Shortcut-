"use client";

import { useId, useState } from "react";
import { buttonLabelGuide, writingTemplates } from "@/data/ux-writing";
import { CopyButton } from "../ui/CopyButton";
import { Panel, fieldClass, labelClass } from "./ToolKit";

export function UxWritingTool() {
  const [templateId, setTemplateId] = useState(writingTemplates[0].id);
  const [values, setValues] = useState<Record<string, Record<string, string>>>({});
  const id = useId();
  const t = writingTemplates.find((x) => x.id === templateId)!;
  const v = values[templateId] ?? {};
  const output = t.build(v);
  const plain = output.map((o) => `${o.label}: ${o.text}`).join("\n");

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Message type">
        {writingTemplates.map((x) => (
          <button key={x.id} type="button" aria-pressed={x.id === templateId} onClick={() => setTemplateId(x.id)} className={`min-h-10 rounded-sm border px-3 text-sm ${x.id === templateId ? "border-ink bg-ink font-medium text-paper" : "border-line-strong hover:border-ink"}`}>{x.title}</button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title={`${t.title}: fill in`}>
          <p className="mb-4 text-ink-2">{t.use}</p>
          <div className="flex flex-col gap-4">
            {t.fields.map((f) => (
              <div key={f.key}>
                <label htmlFor={id + f.key} className={labelClass}>{f.label}</label>
                {f.hint && <p className="text-sm text-ink-2">{f.hint}</p>}
                <input id={id + f.key} value={v[f.key] ?? ""} placeholder={f.example} onChange={(e) => setValues({ ...values, [templateId]: { ...v, [f.key]: e.target.value } })} className={fieldClass} />
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-ink-3">Fields you have not typed in use the grey example, so you can see how the message reads. Type in an optional field and clear it to leave that part out.</p>
        </Panel>

        <div className="flex flex-col gap-6">
          <Panel title="Your message">
            <dl className="space-y-3" aria-live="polite">
              {output.map((o) => (
                <div key={o.label}>
                  <dt className="text-sm font-semibold text-ink-3">{o.label}</dt>
                  <dd className="text-lg">{o.text}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4"><CopyButton text={plain} label="Copy message" /></div>
          </Panel>
          <Panel title="Why this works">
            <ul className="list-disc space-y-1 pl-5 text-ink-2">{t.why.map((w) => <li key={w}>{w}</li>)}</ul>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-sm border-l-4 border-danger bg-danger-wash p-3"><p className="text-sm font-semibold text-danger">Before</p><p className="mt-1 text-sm">{t.before}</p></div>
              <div className="rounded-sm border-l-4 border-ok bg-ok-wash p-3"><p className="text-sm font-semibold text-ok">After</p><p className="mt-1 text-sm">{t.after}</p></div>
            </div>
          </Panel>
        </div>
      </div>

      <Panel title="Button labels">
        <p className="text-ink-2">Start with a verb, and name the thing when it is not obvious. People should know what a button does without reading the text around it.</p>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <div><p className="text-sm font-semibold">Avoid on their own</p><p className="mt-1 text-ink-2">{buttonLabelGuide.avoid.join(", ")}</p></div>
          <div><p className="text-sm font-semibold">Prefer</p><p className="mt-1 text-ink-2">{buttonLabelGuide.prefer.join(", ")}</p></div>
        </div>
      </Panel>
    </div>
  );
}
