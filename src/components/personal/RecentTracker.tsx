"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { addRecent, recentStore } from "@/lib/personal";

// Pages that are about finding things, not things to come back to.
const SKIP = new Set(["/", "/search", "/saved", "/404", "/_not-found"]);

/** Adds each page the reader opens to Recently viewed, in this browser only. */
export function RecentTracker() {
  const pathname = usePathname();
  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    if (SKIP.has(path)) return;
    // The document title is updated just after navigation, so read it on the next frame.
    const timer = window.setTimeout(() => {
      const title = document.title.replace(/\s*\|\s*Shortcut$/, "").trim() || path;
      recentStore.set((list) => addRecent(list, { href: path, title }));
    }, 250);
    return () => window.clearTimeout(timer);
  }, [pathname]);
  return null;
}
