import type { Metadata } from "next";
import { Redirect } from "@/components/layout/Redirect";

export const metadata: Metadata = { title: "Templates", robots: { index: false } };

export default function OldTemplatesPage() {
  return <Redirect to="/templates" label="Templates" />;
}
