import type { ReactNode } from "react";

export function Panel({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  const hid = id ?? `panel-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <section aria-labelledby={hid} className="rounded-md border border-line-strong p-4 md:p-5">
      <h2 id={hid} className="text-lg font-semibold">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export const fieldClass = "mt-1 h-11 w-full rounded-sm border border-line-strong px-3 focus:border-ink";
export const labelClass = "block text-sm font-medium";
