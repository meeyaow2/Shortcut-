import { SaveButton } from "../personal/SaveButton";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

/** Breadcrumbs and the Save button, for page headers that are not built with PageHeader. */
export function PageTrail({ trail, current, saveTitle }: { trail: Crumb[]; current: string; saveTitle?: string }) {
  return (
    <div className="flex min-h-9 flex-wrap items-center justify-between gap-x-4 gap-y-2">
      <Breadcrumbs trail={trail} current={current} />
      <SaveButton title={saveTitle ?? current} />
    </div>
  );
}
