"use client";

import { Check, X } from "lucide-react";

/** What to do and what to avoid, side by side. */
export function DoDont({ dos, donts }: { dos: string[]; donts: string[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="rounded-md border border-line p-4">
        <h3 className="font-sans text-sm font-semibold tracking-normal text-ok">Do</h3>
        <ul className="mt-2 space-y-1.5">
          {dos.map((item) => (
            <li key={item} className="flex gap-2">
              <Check aria-hidden className="mt-1 size-4 shrink-0 text-ok" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-md border border-line p-4">
        <h3 className="font-sans text-sm font-semibold tracking-normal text-warn">Don&rsquo;t</h3>
        <ul className="mt-2 space-y-1.5">
          {donts.map((item) => (
            <li key={item} className="flex gap-2">
              <X aria-hidden className="mt-1 size-4 shrink-0 text-warn" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
