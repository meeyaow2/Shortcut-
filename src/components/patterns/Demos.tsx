"use client";

import type { ComponentType } from "react";
import { BulkDemo, DestructiveDemo, HierarchyDemo, IconButtonsDemo, MenuDemo } from "./demos/actions";
import { ChartDemo, CollectionDemo, FiltersDemo, MasterDetailDemo, PagingDemo } from "./demos/data";
import { EmptyDemo, LoadingDemo, MessagesDemo, UndoDemo, ValidationDemo } from "./demos/feedback";
import { AutosaveDemo, ChoiceDemo, FormStepsDemo, InlineEditDemo, RequiredDemo, ToggleDemo } from "./demos/forms";
import { AccordionDemo, BreadcrumbsDemo, NavLayoutDemo, OverlayDemo, TabsDemo, TooltipDemo } from "./demos/overlays";

/** Live, working examples for the Pattern Decision Library, keyed by PatternComparison.demo. */
export const demos: Record<string, ComponentType> = {
  overlay: OverlayDemo,
  tooltip: TooltipDemo,
  tabs: TabsDemo,
  navlayout: NavLayoutDemo,
  breadcrumbs: BreadcrumbsDemo,
  accordion: AccordionDemo,
  collection: CollectionDemo,
  paging: PagingDemo,
  filters: FiltersDemo,
  chart: ChartDemo,
  masterdetail: MasterDetailDemo,
  formsteps: FormStepsDemo,
  choice: ChoiceDemo,
  toggle: ToggleDemo,
  inlineedit: InlineEditDemo,
  autosave: AutosaveDemo,
  required: RequiredDemo,
  messages: MessagesDemo,
  loading: LoadingDemo,
  undo: UndoDemo,
  empty: EmptyDemo,
  validation: ValidationDemo,
  hierarchy: HierarchyDemo,
  iconbuttons: IconButtonsDemo,
  bulk: BulkDemo,
  menu: MenuDemo,
  destructive: DestructiveDemo,
};

export function PatternDemo({ demo }: { demo: string }) {
  const Demo = demos[demo];
  return Demo ? <Demo /> : null;
}
