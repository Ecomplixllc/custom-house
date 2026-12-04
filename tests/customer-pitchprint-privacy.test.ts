import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("customer and shop redaction cover regular-customer PitchPrint records", () => {
  const customerRedact = readFileSync(
    "app/routes/webhooks.customers.redact.tsx",
    "utf8",
  );
  const shopRedact = readFileSync(
    "app/routes/webhooks.shop.redact.tsx",
    "utf8",
  );
  const dataRequest = readFileSync(
    "app/routes/webhooks.customers.data_request.tsx",
    "utf8",
  );

  assert.match(
    customerRedact,
    /customerPitchPrintDesign\.deleteMany\(\{[\s\S]*?where: \{ shop, customerId \}/,
  );
  assert.match(
    customerRedact,
    /pendingCustomerPitchPrintDesign\.deleteMany\(\{[\s\S]*?claimedCustomerId: customerId/,
  );
  assert.match(
    shopRedact,
    /pendingCustomerPitchPrintDesign\.deleteMany\(\{ where: \{ shop \} \}\)/,
  );
  assert.match(
    shopRedact,
    /customerPitchPrintDesign\.deleteMany\(\{ where: \{ shop \} \}\)/,
  );
  assert.match(
    dataRequest,
    /customerPitchPrintDesign\.count\(\{ where: \{ shop, customerId \} \}\)/,
  );
  assert.match(
    dataRequest,
    /pendingCustomerPitchPrintDesign\.count\([\s\S]*?claimedCustomerId: customerId/,
  );
});
