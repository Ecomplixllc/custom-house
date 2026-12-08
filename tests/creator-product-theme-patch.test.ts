import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const patch = readFileSync(
  new URL(
    "../docs/theme-patches/creator-product-seo-head-theme-212052672857.patch",
    import.meta.url,
  ),
  "utf8",
);

test("Creator Product theme bridge falls back for incomplete or malformed metadata", () => {
  assert.match(
    patch,
    /contains 'data-customhouse-seo-title="' and customhouse_proxy_layout contains 'data-customhouse-seo-description="'/,
  );
  assert.match(patch, /customhouse_encoded_title \| base64_decode/);
  assert.match(patch, /customhouse_encoded_description \| base64_decode/);
  assert.match(patch, /customhouse_decoded_title \| base64_encode/);
  assert.match(patch, /customhouse_decoded_description \| base64_encode/);
  assert.match(
    patch,
    /customhouse_decoded_title != blank and customhouse_decoded_description != blank/,
  );
  assert.match(
    patch,
    /customhouse_reencoded_title == customhouse_encoded_title and customhouse_reencoded_description == customhouse_encoded_description/,
  );
});
