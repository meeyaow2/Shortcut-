"use client";

import { Check, Copy, Download } from "lucide-react";
import { useState } from "react";
import { copyText, downloadText } from "@/lib/download";
import { buttonClass } from "./Button";

/** Copies text and says so for two seconds, visibly and to screen readers. */
export function CopyButton({ text, label = "Copy", size = "sm" }: { text: string | (() => string); label?: string; size?: "sm" | "md" }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  return (
    <button
      type="button"
      onClick={async () => {
        const ok = await copyText(typeof text === "function" ? text() : text);
        setState(ok ? "copied" : "failed");
        window.setTimeout(() => setState("idle"), 2000);
      }}
      className={buttonClass("secondary", size)}
    >
      {state === "copied" ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
      <span aria-live="polite">{state === "copied" ? "Copied" : state === "failed" ? "Copy failed: select and copy instead" : label}</span>
    </button>
  );
}

export function DownloadButton({
  filename,
  text,
  label = "Download .md",
  type,
  size = "sm",
}: {
  filename: string | (() => string);
  text: string | (() => string);
  label?: string;
  type?: string;
  size?: "sm" | "md";
}) {
  return (
    <button
      type="button"
      onClick={() => downloadText(typeof filename === "function" ? filename() : filename, typeof text === "function" ? text() : text, type)}
      className={buttonClass("secondary", size)}
    >
      <Download aria-hidden className="size-4" />
      {label}
    </button>
  );
}
