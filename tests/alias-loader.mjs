// Lets node --test load modules that import "@/..." (the Next.js path alias)
// and extensionless relative paths, so tests can use the real search index.
import { existsSync, statSync } from "node:fs";
import { register } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

if (!globalThis.__shortcutAliasRegistered) {
  globalThis.__shortcutAliasRegistered = true;
  register(import.meta.url, import.meta.url);
}

const src = new URL("../src/", import.meta.url);

function withExtension(url) {
  const path = fileURLToPath(url);
  if (existsSync(path) && statSync(path).isFile()) return url;
  for (const ext of [".ts", ".tsx", "/index.ts"]) if (existsSync(path + ext)) return pathToFileURL(path + ext).href;
  return url;
}

export async function resolve(specifier, context, next) {
  if (specifier.startsWith("@/")) return next(withExtension(new URL(specifier.slice(2), src).href), context);
  if ((specifier.startsWith("./") || specifier.startsWith("../")) && context.parentURL?.includes("/src/") && !/\.(m?js|tsx?|json)$/.test(specifier)) {
    return next(withExtension(new URL(specifier, context.parentURL).href), context);
  }
  return next(specifier, context);
}
