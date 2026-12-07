import type { Metadata } from "next";
import { SpacingScaleTool } from "@/components/tools/SpacingScale";
import { ToolLayout } from "@/components/tools/ToolLayout";
import { getDesignTool } from "@/data/tools";

const tool = getDesignTool("spacing-scale")!;
export const metadata: Metadata = { title: tool.title, description: tool.summary };

export default function Page() {
  return (
    <ToolLayout slug="spacing-scale">
      <SpacingScaleTool />
    </ToolLayout>
  );
}
