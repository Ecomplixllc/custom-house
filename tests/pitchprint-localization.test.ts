import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const canonicalPath = "pitchprint-localization/customhouse-pitchprint-language.js";
const deployedPaths = [
  "theme-live-cart/assets/customhouse-pitchprint-language.js",
  "extensions/customhouse-creator-storefront/assets/customhouse-pitchprint-language.js",
];

type PitchPrintLocalization = {
  normalizeLocale(value?: unknown): "sv" | "en";
  editsFor(locale?: unknown): Record<string, unknown>;
  apply(clientGlobal: Record<string, unknown>, locale?: unknown): Record<string, unknown>;
};

function loadBundle(path = canonicalPath): PitchPrintLocalization {
  const source = readFileSync(path, "utf8");
  const sandbox: Record<string, unknown> = {};
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  vm.runInNewContext(source, sandbox, { filename: path });
  const api = sandbox.CustomHousePitchPrintLocalization;
  assert.ok(api && typeof api === "object");
  return api as PitchPrintLocalization;
}

test("PitchPrint localization bundle is present", () => {
  assert.equal(existsSync(canonicalPath), true);
});

test("PitchPrint locale normalization preserves English and defaults every other locale to Swedish", () => {
  const api = loadBundle();
  assert.equal(api.normalizeLocale("sv-SE"), "sv");
  assert.equal(api.normalizeLocale("sv_SE"), "sv");
  assert.equal(api.normalizeLocale("en-GB"), "en");
  assert.equal(api.normalizeLocale("EN_us"), "en");
  assert.equal(api.normalizeLocale("de-DE"), "sv");
  assert.equal(api.normalizeLocale(""), "sv");
  assert.equal(api.normalizeLocale(undefined), "sv");
});

test("Swedish PitchPrint edits cover labels reproduced in the live public and Creator editors", () => {
  const edits = loadBundle().editsFor("sv-SE") as Record<string, any>;
  const expected = {
    upload_description: "Ladda upp bilder från",
    upload_computer: "Dator",
    upload_phone: "Telefon",
    preview: "Förhandsgranska",
    preview_tip: "Förhandsgranska ditt arbete",
    toggle_grid: "Visa eller dölj rutnät",
    add_color_tip: "Lägg till ny färg",
    align_tip: "Justera objekt",
    copy_tip: "Duplicera objekt",
    delete_tip: "Ta bort objekt",
    draw_tip: "Rita på arbetsytan",
    edit_text_tip: "Redigera text",
    remove_bg: "Ta bort bakgrund",
    text_size_tip: "Textstorlek",
    submit: "Skicka in",
    cancel: "Avbryt",
    welcome: "Välkommen",
  };
  for (const [key, value] of Object.entries(expected)) {
    assert.equal(edits[key], value, key);
  }
  assert.equal(edits.modules["design-selector"].keep, "Fortsätt designa");
  assert.equal(edits.modules["design-selector"].use_new, "Använd ny design");
  assert.equal(edits.modules["phone-upload"].title, "Ladda upp bilder från din telefon");
});

test("Swedish PitchPrint edits merge nested modules without deleting merchant customizations", () => {
  const api = loadBundle();
  const merchantModule = { enabled: true, label: "Merchant value" };
  const client = {
    langCode: "en",
    langEdits: {
      merchant_label: "Keep me",
      modules: {
        merchant: merchantModule,
        "design-selector": { merchant_label: "Keep nested" },
      },
    },
  };

  api.apply(client, "sv-SE");

  assert.equal(client.langCode, "sv");
  assert.equal(client.langEdits.merchant_label, "Keep me");
  assert.equal(client.langEdits.modules.merchant.enabled, merchantModule.enabled);
  assert.equal(client.langEdits.modules.merchant.label, merchantModule.label);
  assert.equal(client.langEdits.modules["design-selector"].merchant_label, "Keep nested");
  assert.equal(client.langEdits.modules["design-selector"].keep, "Fortsätt designa");
});

test("explicit English PitchPrint selection does not receive Swedish overrides", () => {
  const api = loadBundle();
  const existing = {
    merchant_label: "Keep me",
    modules: { merchant: { enabled: true } },
  };
  const client = { langCode: "sv", langEdits: existing };

  const result = api.apply(client, "en-US");

  assert.equal(client.langCode, "en");
  assert.equal(client.langEdits, existing);
  assert.equal((client.langEdits as Record<string, unknown>).preview, undefined);
  assert.equal(result, client);
});

test("theme and Creator extension deploy the exact tested PitchPrint language bundle", () => {
  const canonical = readFileSync(canonicalPath, "utf8");
  for (const path of deployedPaths) {
    assert.equal(readFileSync(path, "utf8"), canonical, path);
  }
});

test("storefront loads and applies the tested PitchPrint language bundle before Shopify header scripts", () => {
  const snippet = readFileSync(
    "theme-live-cart/snippets/customhouse-pitchprint-locale.liquid",
    "utf8",
  );
  const layout = readFileSync("theme-live-cart/layout/theme.liquid", "utf8");

  assert.match(
    snippet,
    /<script src="\{\{ 'customhouse-pitchprint-language\.js' \| asset_url \}\}"><\/script>/,
  );
  assert.match(
    snippet,
    /CustomHousePitchPrintLocalization\.apply\(window\.PPCLIENT, customhousePitchPrintLocale\)/,
  );
  assert.ok(
    layout.indexOf("render 'customhouse-pitchprint-locale'") <
      layout.indexOf("content_for_header"),
  );
});

