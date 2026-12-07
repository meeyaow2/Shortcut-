import type { Metadata } from "next";
import { TypeScaleTool } from "@/components/tools/TypeScale";
import { ToolLayout } from "@/components/tools/ToolLayout";
import { getDesignTool } from "@/data/tools";

const tool = getDesignTool("type-scale")!;
export const metadata: Metadata = { title: tool.title, description: tool.summary };

export default function Page() {
  return (
    <ToolLayout slug="type-scale">
      <TypeScaleTool />
    </ToolLayout>
  );
}
