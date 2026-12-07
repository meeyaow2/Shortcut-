import assert from "node:assert/strict";
import { test } from "node:test";
import { formatSgd, parseSgPhone, parseSgPostalCode } from "../src/lib/sg.ts";

test("phone numbers: lenient input, normalised output", () => {
  assert.equal(parseSgPhone("9123 4567").formatted, "+65 9123 4567");
  assert.equal(parseSgPhone("+65 6123-4567").kind, "fixed line");
  assert.equal(parseSgPhone("0065 81234567").formatted, "+65 8123 4567");
  assert.equal(parseSgPhone("1234567").ok, false);
  assert.equal(parseSgPhone("+44 20 7946 0958").ok, false);
  assert.equal(parseSgPhone("").ok, false);
});

test("postal codes: six digits, spaces and a leading 'Singapore' allowed", () => {
  assert.equal(parseSgPostalCode("Singapore 238 801").value, "238801");
  assert.equal(parseSgPostalCode("018956").ok, true);
  assert.equal(parseSgPostalCode("12345").ok, false);
  assert.equal(parseSgPostalCode("12a456").ok, false);
});

test("currency formatting", () => {
  assert.equal(formatSgd(1234.5), "S$1,234.50");
  assert.equal(formatSgd(-20, 0), "-S$20");
});
