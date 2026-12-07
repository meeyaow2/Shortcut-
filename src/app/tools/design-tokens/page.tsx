import type { Metadata } from "next";
import { DesignTokensTool } from "@/components/tools/DesignTokens";
import { ToolLayout } from "@/components/tools/ToolLayout";
import { getDesignTool } from "@/data/tools";

const tool = getDesignTool("design-tokens")!;
export const metadata: Metadata = { title: tool.title, description: tool.summary };

export default function Page() {
  return (
    <ToolLayout slug="design-tokens">
      <DesignTokensTool />
    </ToolLayout>
  );
}
