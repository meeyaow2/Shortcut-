import { LINK_CHECK_DATE, linksOk } from "./link-check.generated";

const strip = (url: string) => url.split("#")[0].replace(/\/$/, "");
const ok = new Set(linksOk.map(strip));

/**
 * The date of the last link check when every given URL opened, else null.
 * A link check only says the page opened; see verification.ts for content checks.
 */
export function linksCheckedOn(urls: readonly string[]): string | null {
  if (urls.length === 0) return null;
  return urls.every((u) => ok.has(strip(u))) ? LINK_CHECK_DATE : null;
}
