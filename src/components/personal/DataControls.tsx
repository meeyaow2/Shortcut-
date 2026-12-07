"use client";

import { Download, Trash2, Upload } from "lucide-react";
import { useRef, useState } from "react";
import { browserStorage, clearAll, createBackup, parseBackup, reloadAllStores, restoreBackup, shortcutKeys } from "@/lib/local";
import { downloadText } from "@/lib/download";
import { reloadLibrary } from "@/lib/store";
import { useHydrated } from "@/hooks/useStore";
import { buttonClass } from "../ui/Button";

const KEY_LABELS: Record<string, string> = {
  "shortcut.saved.v1": "Saved pages",
  "shortcut.recent.v1": "Recently viewed",
  "shortcut.searches.v1": "Recent searches",
  "shortcut.prefs.v1": "Library filters",
  "shortcut.library.v1": "Context, viewport and checklist preferences",
  "shortcut.projects.v1": "Solo Designer Kit projects",
  "shortcut.reviews.v1": "Design reviews",
  "shortcut.heuristics.v1": "Heuristic evaluations",
  "shortcut.handoff.v1": "Handoff documents",
  "shortcut.templates.v1": "Template drafts",
  "shortcut.tools.v1": "Tool settings",
};

/**
 * Explains what is stored, and backs it up, restores it or clears it. Restore
 * and clear both ask first, because they replace what is here.
 */
export function DataControls() {
  const hydrated = useHydrated();
  const file = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<{ tone: "ok" | "error"; text: string } | null>(null);
  const [, setTick] = useState(0);
  const storage = hydrated ? browserStorage() : null;
  const keys = hydrated ? shortcutKeys(storage) : [];

  function exportData() {
    const backup = createBackup(storage);
    downloadText(`shortcut-backup-${backup.exportedAt.slice(0, 10)}.json`, JSON.stringify(backup, null, 2), "application/json");
    setMessage({ tone: "ok", text: `Backup downloaded with ${Object.keys(backup.data).length} saved items.` });
  }

  async function importData(fileToRead: File) {
    const parsed = parseBackup(await fileToRead.text());
    if (!parsed.ok) {
      setMessage({ tone: "error", text: parsed.error });
      return;
    }
    const count = Object.keys(parsed.backup.data).length;
    if (!window.confirm(`Replace what Shortcut has saved in this browser with the ${count} items in this backup? This cannot be undone.`)) return;
    const written = restoreBackup(storage, parsed.backup, "replace");
    reloadAllStores();
    reloadLibrary();
    setTick((n) => n + 1);
    setMessage({ tone: "ok", text: `Restored ${written.length} items from the backup made ${parsed.backup.exportedAt.slice(0, 10) || "on an unknown date"}.` });
  }

  function clearData() {
    if (!window.confirm("Delete everything Shortcut has saved in this browser, including projects and reviews? Download a backup first if you might want it. This cannot be undone.")) return;
    clearAll(storage);
    reloadAllStores();
    reloadLibrary();
    setTick((n) => n + 1);
    setMessage({ tone: "ok", text: "Everything Shortcut saved in this browser has been deleted." });
  }

  if (hydrated && !storage) {
    return (
      <p className="rounded-md border border-warn bg-warn-wash p-4 text-warn">
        This browser is not letting Shortcut save anything, which happens in some private windows or when site data is blocked. Everything still works, but nothing will be kept after you close the tab.
      </p>
    );
  }

  return (
    <div>
      <p className="max-w-read text-ink-2">
        Shortcut has no accounts and no server. What you save stays in this browser on this device, and is lost if you clear site data or switch browsers. Download a backup to keep it or move it.
      </p>
      <h3 className="mt-5 font-sans text-sm font-semibold tracking-normal text-ink-3">Stored here now</h3>
      {keys.length === 0 ? (
        <p className="mt-1 text-ink-2">Nothing yet.</p>
      ) : (
        <ul className="mt-1 list-disc pl-5 text-ink-2">
          {keys.map((key) => (
            <li key={key}>{KEY_LABELS[key] ?? key}</li>
          ))}
        </ul>
      )}
      <div className="mt-5 flex flex-wrap gap-2">
        <button type="button" onClick={exportData} className={buttonClass("primary")} disabled={!hydrated}>
          <Download aria-hidden className="size-4" />
          Download backup (.json)
        </button>
        <button type="button" onClick={() => file.current?.click()} className={buttonClass("secondary")} disabled={!hydrated}>
          <Upload aria-hidden className="size-4" />
          Restore from backup
        </button>
        <input
          ref={file}
          type="file"
          accept="application/json,.json"
          className="sr-only"
          tabIndex={-1}
          aria-label="Choose a Shortcut backup file"
          onChange={(event) => {
            const chosen = event.target.files?.[0];
            if (chosen) void importData(chosen);
            event.target.value = "";
          }}
        />
        <button type="button" onClick={clearData} className={buttonClass("ghost", "md", "text-warn hover:text-warn")} disabled={!hydrated || keys.length === 0}>
          <Trash2 aria-hidden className="size-4" />
          Delete all saved data
        </button>
      </div>
      <p role="status" className={`mt-3 min-h-6 text-sm ${message?.tone === "error" ? "font-medium text-warn" : "text-ok"}`}>
        {message?.text}
      </p>
    </div>
  );
}
