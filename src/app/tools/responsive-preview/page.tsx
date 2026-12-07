import type { Metadata } from "next";
import { ResponsivePreviewTool } from "@/components/tools/ResponsivePreview";
import { ToolLayout } from "@/components/tools/ToolLayout";
import { getDesignTool } from "@/data/tools";

const tool = getDesignTool("responsive-preview")!;
export const metadata: Metadata = { title: tool.title, description: tool.summary };

export default function Page() {
  return (
    <ToolLayout slug="responsive-preview">
      <ResponsivePreviewTool />
    </ToolLayout>
  );
}
