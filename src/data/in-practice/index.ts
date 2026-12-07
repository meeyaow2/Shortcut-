import { developerSituations } from "./developers";
import { productSituations } from "./product";
import { soloSituations } from "./solo";
import { stakeholderSituations } from "./stakeholders";
import type { Situation } from "./types";

export * from "./types";

export const situations: Situation[] = [...stakeholderSituations, ...developerSituations, ...soloSituations, ...productSituations];

export function getSituation(id: string): Situation | undefined {
  return situations.find((s) => s.id === id);
}
