import type { Metadata } from "next";
import { EditorialLabel } from "@/components/craft/Craft";
import { TemplateLibrary } from "@/components/templates/TemplateLibrary";
import { PageHeader } from "@/components/ui/PageHeader";
import { templates } from "@/data/templates";

export const metadata: Metadata = {
  title: "Templates",
  description: "Editable templates for briefs, research, decisions, reviews and handoff. Copy them, download them as Markdown, or edit them in your browser.",
};

export default function TemplatesPage() {
  return (
    <div className="page">
      <PageHeader
        variant="desk"
        kind="Workspace"
        area="workspace"
        trail={[]}
        title="Templates"
        lede={`${templates.length} plain templates for the documents a designer writes most: briefs, research plans, decision records, reviews and handoffs. Edit one here, then copy it or download it as Markdown.`}
      >
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-2">
          <EditorialLabel kind="craft-guidance" />
          <span>Edits are saved in this browser only. Back them up from Saved.</span>
        </div>
      </PageHeader>
      <div className="pt-8">
        <TemplateLibrary templates={templates} />
      </div>
    </div>
  );
}
