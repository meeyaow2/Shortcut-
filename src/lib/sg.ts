/**
 * Lenient parsing for common Singapore inputs. These accept what people
 * naturally type and normalise it; they do not check that a number or postal
 * code actually exists.
 */

export interface PhoneResult {
  ok: boolean;
  /** Normalised as +65 XXXX XXXX when ok. */
  formatted?: string;
  kind?: "mobile" | "fixed line" | "other";
  message: string;
}

export function parseSgPhone(input: string): PhoneResult {
  const raw = input.trim();
  if (!raw) return { ok: false, message: "Enter a phone number." };
  let digits = raw.replace(/[\s\-().]/g, "");
  if (digits.startsWith("+65")) digits = digits.slice(3);
  else if (digits.startsWith("0065")) digits = digits.slice(4);
  else if (digits.startsWith("+")) return { ok: false, message: "This looks like a number outside Singapore. Accept it if your service allows overseas numbers." };
  if (!/^\d+$/.test(digits)) return { ok: false, message: "Use digits only. Spaces, dashes and +65 are fine." };
  if (digits.length !== 8) return { ok: false, message: `Singapore numbers have 8 digits after +65. This has ${digits.length}.` };
  const first = digits[0];
  const kind = first === "8" || first === "9" ? "mobile" : first === "6" ? "fixed line" : "other";
  return { ok: true, formatted: `+65 ${digits.slice(0, 4)} ${digits.slice(4)}`, kind, message: kind === "other" ? "Valid length. It does not start with 6, 8 or 9, so check it is the number you meant." : `Looks like a ${kind} number.` };
}

export function parseSgPostalCode(input: string): { ok: boolean; value?: string; message: string } {
  const v = input.replace(/\s/g, "").replace(/^singapore/i, "");
  if (!v) return { ok: false, message: "Enter a postal code." };
  if (!/^\d+$/.test(v)) return { ok: false, message: "Postal codes are numbers only." };
  if (v.length !== 6) return { ok: false, message: `Singapore postal codes have 6 digits. This has ${v.length}.` };
  return { ok: true, value: v, message: "Valid format. Use it to look up the street address." };
}

/** S$1,234.50 style. Pass decimals 0 for whole-dollar display. */
export function formatSgd(amount: number, decimals = 2): string {
  const sign = amount < 0 ? "-" : "";
  return `${sign}S$${Math.abs(amount).toLocaleString("en-SG", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;
}
