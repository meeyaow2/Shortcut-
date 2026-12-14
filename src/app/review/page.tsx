import type { Metadata } from "next";
import Link from "next/link";
import { ReviewWorkspace } from "@/components/review/ReviewWorkspace";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Design Review",
  description:
    "Structured self-reviews in seven modes, with notes, severity and an exportable summary. Saved in your browser.",
};

export default function ReviewPage() {
  return (
    <div className="page">
      <PageHeader
        area="workspace"
        trail={[]}
        title="Design Review"
        lede="Review your own work item by item before anyone else sees it. Mark each one as passing, needing improvement, not reviewed or not applicable, and note what you saw."
      >
        <p className="mt-3 max-w-read text-sm text-ink-2">
          Seven modes, from a ten-minute check to a full sign-off review. Your
          reviews stay in this browser. For finding usability problems with the
          ten heuristics, use the{" "}
          <Link
            href="/tools/heuristic-evaluation"
            className="font-medium text-accent underline underline-offset-4"
          >
            Heuristic Evaluator
          </Link>
          .
        </p>
      </PageHeader>
      <div className="pt-8">
        <ReviewWorkspace />
      </div>
    </div>
  );
}
