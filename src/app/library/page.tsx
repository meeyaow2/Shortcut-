import type { Metadata } from "next";
import { LibraryBrowser } from "@/components/library/LibraryBrowser";
import { PageHeader } from "@/components/ui/PageHeader";
import { areas, catalog } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Knowledge Library",
  description: "Every main Shortcut resource, filterable by type and experience level.",
};

export default function LibraryPage() {
  return (
    <div className="page">
      <PageHeader
        kind="Index"
        title="Knowledge Library"
        lede="Every main resource in Shortcut, in one list. Filter by what you need, or by how much you already know. Search finds the detail inside each one."
      />
      <div className="pt-6">
        <LibraryBrowser items={catalog} areas={areas} />
      </div>
    </div>
  );
}
