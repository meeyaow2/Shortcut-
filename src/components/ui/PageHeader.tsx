import type { ReactNode } from "react";
import { areaFor, areas, type AreaId } from "@/data/areas";
import { Breadcrumbs, type Crumb } from "../layout/Breadcrumbs";
import { areaArt } from "../visual/AreaArt";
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
   * strip: a compact header for knowledge pages: kind, title and lede, closed by the area's rule.
   * panel: the front page of a section, on the canvas, with the title selected and the area's specimen pinned beside it.
   * desk: the tightest header, for workspace pages where the work starts straight away.
   */
  variant?: "strip" | "panel" | "desk";
  /** What kind of page this is, shown after the area in the mono label ("Guide", "Tool", "Workspace"). */
  kind?: string;
  /** One fact, such as a count, carried on the title's selection tag in a panel header. Decorative; repeat it in the page. */
  fact?: { value: string; label: string };
}

export function PageHeader({ title, lede, children, trail, save = true, saveTitle, saveHref, area, variant = "strip", kind, fact }: PageHeaderProps) {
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
  const label = [info?.label, kind ?? (variant === "panel" ? "Section" : undefined)].filter(Boolean).join(" / ");
  const kicker = label && (
    <p className="head-kicker mono">
      <span aria-hidden className="key" />
      {label}
    </p>
  );

  if (variant === "panel" && id && info) {
    const art = areaArt[id];
    return (
      <header className={`front canvas tone-${info.tone}`}>
        {top}
        <div className="grid grid-cols-[minmax(0,1fr)] items-end gap-x-12 gap-y-6 md:grid-cols-[minmax(0,1fr)_13rem] lg:grid-cols-[minmax(0,1fr)_15rem]">
          <div>
            {kicker}
            <h1 className="mt-3 text-[2.375rem] font-bold leading-[1.02] tracking-[-0.035em] md:text-[3rem] lg:text-[3.375rem]">
              <span className="sel inline-block [--sel-inset:-6px]">
                {title}
                {fact && (
                  <span aria-hidden className="sel-tag mono">
                    {fact.value} {fact.label}
                  </span>
                )}
              </span>
            </h1>
            <p className="mt-4 max-w-read text-lg text-ink-2">{lede}</p>
            {children}
          </div>
          <div aria-hidden className="hidden md:block">
            <div className={`specimen front-spec tone-${info.tone}`}>
              <span className="sp-area">Principle</span>
              <span className="sp-name mt-1">{art.principle}</span>
              <span className="sp-art">{art.art}</span>
            </div>
          </div>
        </div>
      </header>
    );
  }
  if (variant === "desk") {
    return (
      <header className={`desk-head ${info ? `tone-${info.tone}` : ""}`}>
        {top}
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
          <div>
            {kicker}
            <h1 className="mt-1.5 text-[1.875rem] font-bold leading-tight tracking-[-0.03em] md:text-[2.25rem]">{title}</h1>
          </div>
          <p className="max-w-md text-ink-2 lg:pb-1">{lede}</p>
        </div>
        {children}
      </header>
    );
  }
  return (
    <header className={`page-head ${info ? `tone-${info.tone}` : ""}`}>
      {top}
      {kicker}
      <h1 className="mt-2 text-[2rem] font-bold leading-[1.08] tracking-[-0.03em] md:text-[2.75rem]">{title}</h1>
      <p className="mt-3 max-w-read text-lg text-ink-2">{lede}</p>
      {children}
    </header>
  );
}
