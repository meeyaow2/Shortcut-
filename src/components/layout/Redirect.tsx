"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

/**
 * Moves an old address to its new one on a static host, keeping the
 * #fragment so links to a section still land on it. The link is there
 * for anyone whose browser does not follow it automatically.
 */
export function Redirect({ to, label }: { to: string; label: string }) {
  const router = useRouter();
  useEffect(() => {
    router.replace(to + window.location.hash);
  }, [router, to]);
  return (
    <div className="page py-16">
      <h1 className="text-2xl font-semibold">This page has moved</h1>
      <p className="mt-2 text-ink-2">
        It is now <Link href={to} className="font-medium text-accent underline underline-offset-4">{label}</Link>. Taking you there…
      </p>
    </div>
  );
}
