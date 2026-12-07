"use client";

import { useId, type ReactNode } from "react";

/** The framed area a live example sits in. */
export function DemoFrame({ children, caption }: { children: ReactNode; caption?: string }) {
  return (
    <div className="overflow-hidden rounded-md border border-line-strong">
      <div className="bg-[repeating-linear-gradient(135deg,var(--color-wash),var(--color-wash)_8px,#fff_8px,#fff_16px)] p-3 sm:p-5">
        <div className="relative min-h-40 overflow-hidden rounded-md border border-line bg-paper p-4 text-[0.9375rem]">{children}</div>
      </div>
      {caption && <p className="border-t border-line px-4 py-2 text-sm text-ink-2">{caption}</p>}
    </div>
  );
}

/** A small single-choice switcher for picking which variant the example shows. */
export function VariantSwitch<T extends string>({ label, options, value, onChange }: { label: string; options: { value: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  const name = useId();
  return (
    <fieldset className="mb-3">
      <legend className="mb-1.5 text-sm font-semibold text-ink-2">{label}</legend>
      <div className="inline-flex flex-wrap gap-1 rounded-sm border border-line-strong p-1">
        {options.map((o) => (
          <label key={o.value} className={`flex min-h-9 cursor-pointer items-center rounded-sm px-3 text-sm has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${value === o.value ? "bg-ink font-medium text-paper" : "text-ink-2 hover:bg-wash"}`}>
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="sr-only" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export const demoButton = "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-sm border border-line-strong bg-paper px-3 text-sm font-medium text-ink hover:border-ink";
export const demoPrimary = "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-sm bg-ink px-3 text-sm font-medium text-paper hover:bg-accent-strong";
export const demoInput = "h-10 w-full rounded-sm border border-line-strong px-3 focus:border-ink";

export const sampleItems = [
  { id: "INV-1042", name: "Harbour Logistics", owner: "Priya", status: "Overdue", amount: 1240 },
  { id: "INV-1043", name: "Northwind Clinic", owner: "Wei Ling", status: "Paid", amount: 860 },
  { id: "INV-1044", name: "Lumen Studio", owner: "Arif", status: "Draft", amount: 2150 },
  { id: "INV-1045", name: "Kestrel Foods", owner: "Priya", status: "Paid", amount: 430 },
  { id: "INV-1046", name: "Orchid Rentals", owner: "Marcus", status: "Sent", amount: 3990 },
];

export const money = (n: number) => `S$${n.toLocaleString("en-SG")}`;
