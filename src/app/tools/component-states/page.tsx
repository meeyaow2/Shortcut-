import type { Metadata } from "next";
import { ComponentStatesTool } from "@/components/tools/ComponentStates";
import { ToolLayout } from "@/components/tools/ToolLayout";
import { getDesignTool } from "@/data/tools";

const tool = getDesignTool("component-states")!;
export const metadata: Metadata = { title: tool.title, description: tool.summary };

export default function Page() {
  return (
    <ToolLayout slug="component-states">
      <ComponentStatesTool />
    </ToolLayout>
  );
}
