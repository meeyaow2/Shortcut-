"use client";

import { useId, useState } from "react";
import { DemoFrame, demoInput } from "@/components/patterns/DemoKit";
import { parseSgPhone, parseSgPostalCode } from "@/lib/sg";

/** Try the lenient parsing for a Singapore phone number or postal code. */
export function SgInputDemo({ kind }: { kind: "phone" | "postal" }) {
  const id = useId();
  const [value, setValue] = useState(kind === "phone" ? "9123-4567" : "Singapore 238 801");
  const result = kind === "phone" ? parseSgPhone(value) : parseSgPostalCode(value);
  const normalised = kind === "phone" ? (result as ReturnType<typeof parseSgPhone>).formatted : (result as ReturnType<typeof parseSgPostalCode>).value;
  return (
    <DemoFrame caption={kind === "phone" ? "Spaces, dashes and +65 are accepted and normalised. This checks the format only, not whether the number exists." : "Spaces and a leading “Singapore” are accepted. A real form would then look up the address; this one does not send anything."}>
      <label htmlFor={id} className="block text-sm font-semibold">{kind === "phone" ? "Mobile number" : "Postal code"}</label>
      <input id={id} value={value} onChange={(e) => setValue(e.target.value)} inputMode={kind === "phone" ? "tel" : "numeric"} autoComplete={kind === "phone" ? "tel" : "postal-code"} aria-describedby={`${id}-result`} className={`${demoInput} mt-1 max-w-xs`} />
      <div id={`${id}-result`} aria-live="polite" className="mt-2 text-sm">
        <p className={result.ok ? "font-medium" : "font-medium text-danger"}>{result.message}</p>
        {normalised && <p className="text-ink-2">Stored as: <code className="font-mono">{normalised}</code></p>}
      </div>
    </DemoFrame>
  );
}
