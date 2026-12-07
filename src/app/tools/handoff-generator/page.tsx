import type { Metadata } from "next";
import { HandoffGeneratorTool } from "@/components/tools/HandoffGenerator";
import { ToolLayout } from "@/components/tools/ToolLayout";
import { getDesignTool } from "@/data/tools";

const tool = getDesignTool("handoff-generator")!;
export const metadata: Metadata = { title: tool.title, description: tool.summary };

export default function Page() {
  return (
    <ToolLayout slug="handoff-generator">
      <HandoffGeneratorTool />
    </ToolLayout>
  );
}
