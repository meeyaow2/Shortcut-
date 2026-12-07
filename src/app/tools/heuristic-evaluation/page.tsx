import type { Metadata } from "next";
import { HeuristicEvaluatorTool } from "@/components/tools/HeuristicEvaluator";
import { ToolLayout } from "@/components/tools/ToolLayout";
import { SourceMeta } from "@/components/source/Source";
import { heuristicSources } from "@/data/heuristics";
import { getDesignTool } from "@/data/tools";

const tool = getDesignTool("heuristic-evaluation")!;
export const metadata: Metadata = { title: tool.title, description: tool.summary };

export default function Page() {
  return (
    <ToolLayout slug="heuristic-evaluation" after={<div className="mt-4"><SourceMeta citations={heuristicSources} /></div>}>
      <HeuristicEvaluatorTool />
    </ToolLayout>
  );
}
