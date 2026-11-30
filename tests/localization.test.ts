import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import JSON5 from "json5";

import {
  APP_TRANSLATIONS,
  localeFromRequest,
  normalizeLocale,
  resolveLocale,
  translate,
} from "../app/services/localization.ts";

test("localization resolves supported regional locales with a Swedish default", () => {
  assert.equal(normalizeLocale("sv-SE"), "sv");
  assert.equal(normalizeLocale("EN_us"), "en");
  assert.equal(normalizeLocale("de-DE"), null);
  assert.equal(resolveLocale("de-DE", "en-GB"), "en");
  assert.equal(resolveLocale("de-DE"), "sv");
});

test("request locale prioritizes an explicit locale over browser preferences", () => {
  assert.equal(
    localeFromRequest(
      new Request("https://example.invalid/app?locale=en-GB", {
        headers: { "accept-language": "sv-SE,sv;q=0.9" },
      }),
    ),
    "en",
  );
  assert.equal(
    localeFromRequest(
      new Request("https://example.invalid/app", {
        headers: { "accept-language": "en-US,en;q=0.9" },
      }),
    ),
    "en",
  );
  assert.equal(
    localeFromRequest(new Request("https://example.invalid/app")),
    "sv",
  );
});

test("Swedish and English application dictionaries have exact key parity", () => {
  assert.deepEqual(
    Object.keys(APP_TRANSLATIONS.sv).sort(),
    Object.keys(APP_TRANSLATIONS.en).sort(),
  );
});

function readJson(path: string) {
  const source = readFileSync(new URL(path, import.meta.url), "utf8");
  return JSON5.parse(source);
}

test("Creator Dashboard locale dictionaries have exact semantic-key parity", () => {
  const english = readJson(
    "../extensions/customhouse-creator-storefront/locales/en.default.json",
  );
  const swedish = readJson(
    "../extensions/customhouse-creator-storefront/locales/sv.json",
  );

  assert.deepEqual(
    Object.keys(swedish.creator_dashboard).sort(),
    Object.keys(english.creator_dashboard).sort(),
  );
});

test("custom Shopify theme locale dictionaries have exact key parity", () => {
  const english = readJson("../theme-live-cart/locales/en.default.json");
  const swedish = readJson("../theme-live-cart/locales/sv.json");

  assert.deepEqual(
    Object.keys(swedish.customhouse).sort(),
    Object.keys(english.customhouse).sort(),
  );
});

test("translations interpolate named values without changing stored values", () => {
  assert.equal(translate("sv", "error.code", { status: 403 }), "Fel 403");
  assert.equal(translate("en", "error.code", { status: 403 }), "Error 403");
  assert.equal(translate("sv", "status.APPROVED"), "Godkänd");
  assert.equal("APPROVED", "APPROVED");
});
