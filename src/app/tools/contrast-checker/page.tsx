import type { Metadata } from "next";
import { ContrastChecker } from "@/components/tools/ContrastChecker";
import { ToolLayout } from "@/components/tools/ToolLayout";
import { getDesignTool } from "@/data/tools";

const tool = getDesignTool("contrast-checker")!;
export const metadata: Metadata = { title: tool.title, description: tool.summary };

export default function Page() {
  return (
    <ToolLayout slug="contrast-checker">
      <ContrastChecker />
    </ToolLayout>
  );
}
