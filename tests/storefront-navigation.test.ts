import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("published theme owns storefront header navigation and footer", () => {
  const layout = readFileSync("theme-live-cart/layout/theme.liquid", "utf8");
  const header = readFileSync("theme-live-cart/sections/header.liquid", "utf8");
  const footer = readFileSync("theme-live-cart/sections/footer.liquid", "utf8");
  const navigation = readFileSync(
    "theme-live-cart/snippets/customhouse-primary-navigation.liquid",
    "utf8",
  );

  assert.match(layout, /{% sections 'header-group' %}/);
  assert.match(layout, /{{ content_for_layout }}/);
  assert.match(layout, /{% sections 'footer-group' %}/);
  assert.match(header, /"id": "customhouse_primary_menu"/);
  assert.match(header, /"default": "main-menu"/);
  assert.match(
    header,
    /\.customhouse-header__nav a \{[\s\S]*font-family: var\(--font-heading--family, Impact,[\s\S]*font-size: clamp\(14px, 1\.25vw, 19px\);[\s\S]*font-weight: 900;[\s\S]*letter-spacing: normal;[\s\S]*text-shadow: 0 2px 4px rgb\(0 0 0 \/ 0\.45\);/,
  );
  assert.match(
    header,
    /\.customhouse-mobile-drawer__nav a \{[\s\S]*font-family: var\(--font-heading--family, Impact,[\s\S]*font-weight: 900;[\s\S]*letter-spacing: normal;[\s\S]*line-height: 0\.95;/,
  );
  assert.match(
    header,
    /@media screen and \(min-width: 1281px\) and \(max-width: 1599px\) \{[\s\S]*\.customhouse-header__nav \{ gap: 12px; \}[\s\S]*\.customhouse-header__nav a \{ font-size: 14px; \}/,
  );
  assert.match(header, /@media screen and \(max-width: 1280px\)/);
  assert.match(header, /window\.matchMedia\('\(max-width: 1280px\)'\)/);
  assert.match(navigation, /for link in navigation_links/);
  assert.match(navigation, /link\.title/);
  assert.match(navigation, /link\.url/);
  assert.doesNotMatch(navigation, /item_translation_key|item_label/);
  assert.match(
    navigation,
    /<span>{{ link\.title }}<\/span>[\s\S]*>{{ link\.title }}<\/a>/,
  );
  assert.match(footer, /section\.blocks/);
});

test("app proxy storefront pages request the real Shopify theme layout", () => {
  const proxy = readFileSync("app/services/storefront-proxy.server.ts", "utf8");
  const authentication = readFileSync(
    "app/services/storefront-proxy-auth.server.ts",
    "utf8",
  );

  assert.match(authentication, /liquid: context\.liquid/);
  assert.match(proxy, /return context\.liquid\(content, \{/);
  assert.match(proxy, /layout: true/);
  assert.match(proxy, /case "creatorTerms"[\s\S]*storefrontThemeResponse/);
  assert.match(proxy, /case "creatorContent"[\s\S]*storefrontThemeResponse/);
  assert.match(proxy, /case "creator"[\s\S]*storefrontThemeResponse/);
  assert.match(proxy, /case "creatorProduct"[\s\S]*storefrontThemeResponse/);
  assert.doesNotMatch(proxy, /headerAccount: await siteHeaderAccount/);
  assert.doesNotMatch(proxy, /\$\{siteHeader\(input\./);
  assert.doesNotMatch(proxy, /\$\{siteFooter\(\)\}/);
});
