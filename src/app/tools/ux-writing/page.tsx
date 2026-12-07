import type { Metadata } from "next";
import { UxWritingTool } from "@/components/tools/UxWriting";
import { ToolLayout } from "@/components/tools/ToolLayout";
import { getDesignTool } from "@/data/tools";

const tool = getDesignTool("ux-writing")!;
export const metadata: Metadata = { title: tool.title, description: tool.summary };

export default function Page() {
  return (
    <ToolLayout slug="ux-writing">
      <UxWritingTool />
    </ToolLayout>
  );
}
