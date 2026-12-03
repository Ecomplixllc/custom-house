import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const sectionPath = new URL(
  "../theme-live-cart/sections/customhouse-policy-page.liquid",
  import.meta.url,
);
const templatePath = new URL(
  "../theme-live-cart/templates/page.customhouse-policy.json",
  import.meta.url,
);
const metaTagsPath = new URL(
  "../theme-live-cart/snippets/meta-tags.liquid",
  import.meta.url,
);

test("policy pages render Shopify policy bodies inside the custom layout", async () => {
  const source = await readFile(sectionPath, "utf8");

  assert.match(source, /shop\.privacy_policy\.body/);
  assert.match(source, /shop\.terms_of_service\.body/);
  assert.match(source, /shop\.refund_policy\.body/);
  assert.match(source, /shop\.shipping_policy\.body/);
  assert.match(source, /\{\{ policy_page_content \}\}/);
  assert.doesNotMatch(source, /target=["']_blank["']/);
});

test("policy navigation is localized and excludes Accessibility", async () => {
  const [source, templateSource] = await Promise.all([
    readFile(sectionPath, "utf8"),
    readFile(templatePath, "utf8"),
  ]);
  const template = JSON.parse(
    templateSource.replace(/^\/\*[\s\S]*?\*\//, ""),
  ) as {
    sections: { main: { blocks: Record<string, unknown>; block_order: string[] } };
  };

  assert.match(source, /customhouse\.policy_privacy/);
  assert.match(source, /customhouse\.policy_terms_of_service/);
  assert.match(source, /hide_navigation_link = true/);
  assert.equal("accessibility" in template.sections.main.blocks, false);
  assert.equal(template.sections.main.block_order.includes("accessibility"), false);
});

test("policy metadata uses the localized policy title", async () => {
  const source = await readFile(metaTagsPath, "utf8");

  assert.match(source, /when 'privacy-policy'/);
  assert.match(source, /when 'terms-of-service'/);
  assert.match(source, /assign seo_title = 'customhouse\.policy_privacy' \| t/);
  assert.match(source, /\{\{ seo_title \}\}/);
  assert.match(source, /assign og_title = seo_title/);
});
