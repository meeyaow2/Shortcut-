import type { Metadata } from "next";
import { TouchTargetsTool } from "@/components/tools/TouchTargets";
import { ToolLayout } from "@/components/tools/ToolLayout";
import { getDesignTool } from "@/data/tools";

const tool = getDesignTool("touch-targets")!;
export const metadata: Metadata = { title: tool.title, description: tool.summary };

export default function Page() {
  return (
    <ToolLayout slug="touch-targets">
      <TouchTargetsTool />
    </ToolLayout>
  );
}
