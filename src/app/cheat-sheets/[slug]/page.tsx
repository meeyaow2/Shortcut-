import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CheatSheetView } from "@/components/cheats/CheatSheetView";
import { ContrastLesson, FieldAnatomyLesson, LessonFigure, TapTargetLesson } from "@/components/home/Lessons";
import { cheatSheets, getCheatSheet } from "@/data/cheat-sheets";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return cheatSheets.map((sheet) => ({ slug: sheet.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const sheet = getCheatSheet((await params).slug);
  return { title: sheet ? `${sheet.title} cheat sheet` : "Cheat sheet" };
}

// Sheets that open with something to try, where trying it explains the rule faster than reading it.
const leads: Record<string, React.ReactNode> = {
  accessibility: (
    <LessonFigure>
      <TapTargetLesson n="A" tone="sky" />
      <ContrastLesson n="B" tone="coral" />
    </LessonFigure>
  ),
  forms: (
    <LessonFigure>
      <FieldAnatomyLesson n="A" tone="sun" wide noLink />
    </LessonFigure>
  ),
  mobile: (
    <LessonFigure>
      <TapTargetLesson n="A" tone="sky" wide />
    </LessonFigure>
  ),
};

async function Sheet({ params }: Props) {
  const sheet = getCheatSheet((await params).slug);
  if (!sheet) notFound();
  return <CheatSheetView sheet={sheet} lead={leads[sheet.slug]} />;
}

// Route params are read inside Suspense, as this Next.js version expects.
export default function CheatSheetPage({ params }: Props) {
  return (
    <Suspense>
      <Sheet params={params} />
    </Suspense>
  );
}
