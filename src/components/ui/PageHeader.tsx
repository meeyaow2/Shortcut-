import type { ReactNode } from "react";
import { areaFor, areas, type AreaId } from "@/data/areas";
import { Breadcrumbs, type Crumb } from "../layout/Breadcrumbs";
import { SaveButton } from "../personal/SaveButton";

/* Kept out of primitives so client components that use primitives do not bundle the area map. */

interface PageHeaderProps {
  title: string;
  lede: string;
  children?: ReactNode;
  /** The pages above this one. Shown as breadcrumbs when given. */
  trail?: Crumb[];
  /** Offer a Save button for this page. On by default. */
  save?: boolean;
  /** The label saved with the page, when the title alone would be unclear. */
  saveTitle?: string;
  /** The address saved, when it differs from the current path (for example, to keep a search query). */
  saveHref?: string;
  /** The knowledge area, which sets the colour. Defaults to the area of the nearest crumb that has one. */
  area?: AreaId;
  /**
   * strip: a compact header with the area's colour key, for pages people work in.
   * panel: the area's tint with a small composition, for the front page of a section.
   */
  variant?: "strip" | "panel";
  /** One fact shown on a tilted card in a panel header, such as a count. Decorative; repeat it in the page. */
  fact?: { value: string; label: string };
}

export function PageHeader({
  title,
  lede,
  children,
  trail,
  save = true,
  saveTitle,
  saveHref,
  area,
  variant = "strip",
  fact,
}: PageHeaderProps) {
  const id =
    area ??
    [...(trail ?? [])]
      .reverse()
      .map((crumb) => areaFor(crumb.href))
      .find(Boolean);
  const info = id ? areas[id] : undefined;
  const top = (trail || save) && (
    <div className="mb-3 flex min-h-9 flex-wrap items-center justify-between gap-x-4 gap-y-2">
      {trail ? <Breadcrumbs trail={trail} current={title} /> : <span />}
      {save && <SaveButton title={saveTitle ?? title} href={saveHref} />}
    </div>
  );
  const body = (
    <>
      {info && <p className="area-tag">{info.label}</p>}
      <h1 className="mt-1.5 text-3xl font-bold tracking-[-0.025em] md:text-[2.5rem] md:leading-[1.1]">
        {title}
      </h1>
      <p className="mt-2 max-w-read text-lg text-ink-2">{lede}</p>
      {children}
    </>
  );

  if (variant === "panel" && info) {
    return (
      <header className="pt-4 md:pt-6">
        <div
          className={`tone-panel tone-${info.tone} px-5 pb-6 pt-4 md:px-8 md:pb-8 md:pr-64`}
        >
          <div aria-hidden className="tone-art hidden md:block">
            {fact ? (
              <div className="tone-art-card">
                <span className="font-display text-3xl font-bold leading-none tracking-tight">
                  {fact.value}
                </span>
                <span className="mt-1 text-xs font-semibold text-ink-3">
                  {fact.label}
                </span>
              </div>
            ) : (
              <div className="tone-art-tiles">
                <span />
                <span />
                <span />
              </div>
            )}
          </div>
          {top}
          {body}
        </div>
      </header>
    );
  }
  return (
    <header className={`page-head ${info ? `tone-${info.tone}` : ""}`}>
      {top}
      {body}
    </header>
  );
}
