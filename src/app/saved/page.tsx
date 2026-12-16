import type { Metadata } from "next";
import { DataControls } from "@/components/personal/DataControls";
import { RecentList, SavedList } from "@/components/personal/SavedView";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Saved",
  description: "Pages you saved, pages you viewed recently, and the data Shortcut keeps in this browser.",
};

export default function SavedPage() {
  return (
    <div className="page">
      <PageHeader
        variant="desk"
        kind="Workspace"
        area="workspace"
        title="Saved"
        lede="Pages you saved, what you looked at recently, and everything Shortcut keeps in this browser."
        save={false}
      />
      <section aria-labelledby="saved-pages" className="max-w-4xl pt-8">
        <h2 id="saved-pages" className="mb-4 text-2xl font-semibold">
          Saved pages
        </h2>
        <SavedList />
      </section>
      <section aria-labelledby="history" className="section-space max-w-4xl">
        <h2 id="history" className="mb-4 text-2xl font-semibold">
          History
        </h2>
        <RecentList />
      </section>
      <section aria-labelledby="your-data" className="section-space max-w-4xl">
        <h2 id="your-data" className="mb-3 text-2xl font-semibold">
          Your data
        </h2>
        <DataControls />
      </section>
    </div>
  );
}
