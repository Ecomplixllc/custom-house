import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("product page uses the approved Swedish action labels", () => {
  const productTemplate = readFileSync("theme-live-cart/templates/product.json", "utf8");
  const productSection = readFileSync(
    "theme-live-cart/sections/product-information.liquid",
    "utf8",
  );
  const productDetails = readFileSync(
    "theme-live-cart/blocks/_product-details.liquid",
    "utf8",
  );
  const pitchPrintHandoff = readFileSync(
    "theme-live-cart/assets/customhouse-pitchprint-order-handoff.js",
    "utf8",
  );

  assert.match(productTemplate, /"customize_button_label": "Designa nu"/);
  assert.match(
    productSection,
    /"id": "customize_button_label",[\s\S]*?"default": "Designa nu"/,
  );
  assert.match(
    productDetails,
    /\{%- if selected_variant\.available or force_allow_purchase -%\}[\s\S]*?Lägg i varukorg/,
  );
  assert.match(
    productDetails,
    /addButtonLabel\.textContent = canAttemptPurchase \? 'Lägg i varukorg' : 'Slutsåld';/,
  );
  assert.match(productDetails, /data-customhouse-customer-design-actions hidden/);
  assert.match(productDetails, /data-customhouse-customer-edit[\s\S]*?Redigera din design/);
  assert.match(productDetails, /data-customhouse-customer-start-over[\s\S]*?Börja om/);
  assert.match(productDetails, /data-customhouse-design-launch[\s\S]*?Designa nu/);
  assert.doesNotMatch(
    productDetails,
    /if \(pitchPrintRequired\) \{[\s\S]*?openPitchPrintCustomize\(\);[\s\S]*?return;/,
  );
  assert.match(productDetails, /fetch\(cartAddUrl, \{[\s\S]*?method: 'POST'/);
  assert.match(pitchPrintHandoff, /#pp_customize_design_btn/);
  assert.match(pitchPrintHandoff, /PITCHPRINT_BUTTON_LABEL = 'Designa nu'/);
  assert.match(pitchPrintHandoff, /CUSTOMER_ACTIONS_SELECTOR/);
  assert.match(pitchPrintHandoff, /CUSTOMER_EDIT_SELECTOR/);
  assert.match(pitchPrintHandoff, /CUSTOMER_START_OVER_SELECTOR/);
  assert.match(pitchPrintHandoff, /CUSTOMER_DESIGN_LAUNCH_SELECTOR/);
  assert.match(pitchPrintHandoff, /new MutationObserver/);
});
