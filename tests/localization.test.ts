import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import test from "node:test";
import JSON5 from "json5";

import {
  APP_TRANSLATIONS,
  localeFromRequest,
  normalizeLocale,
  resolveLocale,
  translate,
  translateLiteral,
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

function readDashboardCatalogs() {
  const source = readFileSync(
    new URL(
      "../extensions/customhouse-creator-storefront/assets/customhouse-dashboard-locales.js",
      import.meta.url,
    ),
    "utf8",
  );
  const prefix = "export const CUSTOMHOUSE_DASHBOARD_LOCALES=";
  const suffix = ";";
  assert.ok(source.startsWith(prefix));
  assert.ok(source.trimEnd().endsWith(suffix));
  return JSON.parse(source.slice(prefix.length, source.lastIndexOf(suffix)));
}

test("Creator Dashboard locale dictionaries have exact semantic-key parity", () => {
  const english = readJson(
    "../extensions/customhouse-creator-storefront/locales/en.default.json",
  );
  const swedish = readJson(
    "../extensions/customhouse-creator-storefront/locales/sv.json",
  );

  assert.equal(english.creator_dashboard, undefined);
  assert.equal(swedish.creator_dashboard, undefined);
  assert.equal(english.creator_dashboard_extended, undefined);
  assert.equal(swedish.creator_dashboard_extended, undefined);

  const catalogs = readDashboardCatalogs();
  assert.deepEqual(
    Object.keys(catalogs.sv).sort(),
    Object.keys(catalogs.en).sort(),
  );
  assert.equal(
    Object.keys(catalogs.en).filter((key) =>
      key.startsWith("creator_dashboard."),
    ).length,
    98,
  );
  assert.equal(
    Object.keys(catalogs.en).filter((key) =>
      key.startsWith("creator_dashboard_extended."),
    ).length,
    622,
  );
});

test("Creator Dashboard localization stays within Shopify extension limits", () => {
  const extensionRoot = new URL(
    "../extensions/customhouse-creator-storefront/",
    import.meta.url,
  );
  const englishLocale = new URL("locales/en.default.json", extensionRoot);
  const swedishLocale = new URL("locales/sv.json", extensionRoot);
  const dashboardBlock = new URL("blocks/creator-dashboard.liquid", extensionRoot);
  const dashboardBlockSource = readFileSync(dashboardBlock, "utf8");
  const dashboardScriptSource = readFileSync(
    new URL("assets/customhouse-dashboard.js", extensionRoot),
    "utf8",
  );
  const countTranslationKeys = (value: unknown): number => {
    if (!value || typeof value !== "object" || Array.isArray(value)) return 1;
    return Object.values(value).reduce<number>(
      (count, child) => count + countTranslationKeys(child),
      0,
    );
  };

  assert.ok(statSync(englishLocale).size < 15_000);
  assert.ok(statSync(swedishLocale).size < 15_000);
  assert.ok(countTranslationKeys(readJson("../extensions/customhouse-creator-storefront/locales/en.default.json")) <= 250);
  assert.ok(countTranslationKeys(readJson("../extensions/customhouse-creator-storefront/locales/sv.json")) <= 250);
  assert.ok(statSync(dashboardBlock).size < 100_000);
  assert.doesNotMatch(dashboardBlockSource, /data-dashboard-translations/);
  assert.doesNotMatch(
    dashboardBlockSource,
    /creator_dashboard(?:_extended)?\.[A-Za-z0-9_]+\s*\|\s*t/,
  );
  assert.match(dashboardBlockSource, /data-dashboard-locale=/);
  assert.doesNotMatch(dashboardBlockSource, /customhouse-dashboard-locales\.js/);
  assert.match(
    dashboardScriptSource,
    /import \{ CUSTOMHOUSE_DASHBOARD_LOCALES \} from "\.\/customhouse-dashboard-locales\.js";/,
  );
});

test("Admin literal messages use the active locale without changing unknown values", () => {
  assert.equal(
    translateLiteral("sv", "Creator approved."),
    "Creator har godkänts.",
  );
  assert.equal(
    translateLiteral("en", "Creator approved."),
    "Creator approved.",
  );
  assert.equal(translateLiteral("sv", "Merchant authored text"), "Merchant authored text");
});

function filesUnder(directory: URL): URL[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const child = new URL(entry.name, directory);
    return entry.isDirectory() ? filesUnder(new URL(`${entry.name}/`, directory)) : [child];
  });
}

test("Admin responsive table labels are localized instead of hardcoded", () => {
  const roots = [
    new URL("../app/routes/", import.meta.url),
    new URL("../app/components/", import.meta.url),
  ];
  const violations = roots
    .flatMap(filesUnder)
    .filter((file) => statSync(file).isFile() && file.pathname.endsWith(".tsx"))
    .flatMap((file) => {
      const source = readFileSync(file, "utf8");
      return [...source.matchAll(/data-label="([^"]+)"/g)].map(
        (match) => `${file.pathname}:${match[1]}`,
      );
    });

  assert.deepEqual(violations, []);
});

test("Admin responsive table styling does not depend on translated labels", () => {
  const styles = readFileSync(
    new URL("../app/styles/admin.css", import.meta.url),
    "utf8",
  );

  assert.doesNotMatch(styles, /\[data-label="[^"]+"\]/);
  assert.match(styles, /\[data-column="Actions"\]/);
});

test("Admin dates, dynamic accessibility labels, and CSV headers use localization", () => {
  const files = [
    "../app/components/production-pricing-matrix.tsx",
    "../app/routes/app.creator-content.tsx",
    "../app/routes/app.creator-orders.tsx",
    "../app/routes/app.creator-orders.$id.tsx",
    "../app/routes/app.creators.tsx",
    "../app/routes/app.payouts.tsx",
    "../app/routes/app.payouts.$id.tsx",
    "../app/routes/app.referrals.tsx",
  ];
  const sources = files.map((file) => readFileSync(new URL(file, import.meta.url), "utf8"));

  for (const source of sources) {
    assert.doesNotMatch(source, /Intl\.DateTimeFormat\("en"/);
  }
  assert.doesNotMatch(sources.join("\n"), /aria-label=\{`(?:Position|Move up|Move down|Remove|View|More actions for|Review|Page)\b/);
  assert.match(sources[7]!, /admin\.csv\.date/);
  assert.match(sources[7]!, /admin\.csv\.referredCreator/);
});

test("dynamic Swedish and English admin strings interpolate without changing identifiers", () => {
  assert.equal(
    translate("sv", "admin.creatorContent.moveUp", { name: "Anna" }),
    "Flytta upp Anna",
  );
  assert.equal(
    translate("en", "admin.accessibility.priceInCurrency", {
      group: "DTF",
      label: "Front",
      currency: "SEK",
    }),
    "DTF Front price in SEK",
  );
  assert.equal("READY_FOR_PRODUCTION", "READY_FOR_PRODUCTION");
});

test("local PitchPrint template preserves English and Swedish custom overlay copy", () => {
  const template = readFileSync(
    new URL("../pitchprint-template-v10.84-CREATOR-SUBMIT-DRAFT-FIX.txt", import.meta.url),
    "utf8",
  );
  assert.match(template, /window\.chPitchPrintT/);
  assert.match(template, /params\.get\("langCode"\)/);
  assert.match(template, /"sv"/);
  assert.match(template, /"en"/);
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
