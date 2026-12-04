import test from "node:test";
import assert from "node:assert/strict";
import {
  claimPendingCustomerPitchPrintDesign,
  type CustomerPitchPrintDesignDatabase,
  createPendingCustomerPitchPrintDesign,
  latestCustomerPitchPrintDesign,
  normalizeCustomerPitchPrintSave,
  pendingTokenHash,
  saveAuthenticatedCustomerPitchPrintDesign,
} from "../app/services/customer-pitchprint-designs.server.ts";
import { DomainError } from "../app/services/domain.ts";

type Row = Record<string, unknown> & {
  id: string;
  shop: string;
  pitchprintProjectId: string;
  createdAt: Date;
  updatedAt: Date;
};

function databaseHarness() {
  const customer = new Map<string, Row>();
  const pending = new Map<string, Row>();
  let sequence = 0;
  const nextId = () => `row_${++sequence}`;
  const key = (shop: string, projectId: string) => `${shop}:${projectId}`;

  const database = {
    customerPitchPrintDesign: {
      async findUnique(args: unknown) {
        const input = args as { where: Record<string, unknown> };
        const where = input.where;
        if (where.id) return Array.from(customer.values()).find((row) => row.id === where.id) ?? null;
        const composite = where.shop_pitchprintProjectId as { shop: string; pitchprintProjectId: string };
        return customer.get(key(composite.shop, composite.pitchprintProjectId)) ?? null;
      },
      async findFirst(args: unknown) {
        const input = args as { where: Record<string, unknown> };
        return Array.from(customer.values())
          .filter((row) => Object.entries(input.where).every(([name, value]) => row[name] === value))
          .sort((left, right) => right.updatedAt.getTime() - left.updatedAt.getTime())[0] ?? null;
      },
      async create(args: unknown) {
        const input = args as { data: Record<string, unknown> };
        const now = new Date();
        const row = { id: nextId(), createdAt: now, updatedAt: now, ...input.data } as Row;
        customer.set(key(row.shop, row.pitchprintProjectId), row);
        return row;
      },
      async update(args: unknown) {
        const input = args as { where: { id: string }; data: Record<string, unknown> };
        const current = Array.from(customer.values()).find((row) => row.id === input.where.id)!;
        const row = { ...current, ...input.data, updatedAt: new Date() } as Row;
        customer.set(key(row.shop, row.pitchprintProjectId), row);
        return row;
      },
    },
    pendingCustomerPitchPrintDesign: {
      async findUnique(args: unknown) {
        const input = args as { where: Record<string, unknown> };
        const where = input.where;
        if (where.tokenHash) return Array.from(pending.values()).find((row) => row.tokenHash === where.tokenHash) ?? null;
        const composite = where.shop_pitchprintProjectId as { shop: string; pitchprintProjectId: string };
        return pending.get(key(composite.shop, composite.pitchprintProjectId)) ?? null;
      },
      async create(args: unknown) {
        const input = args as { data: Record<string, unknown> };
        const now = new Date();
        const row = { id: nextId(), createdAt: now, updatedAt: now, ...input.data } as Row;
        pending.set(key(row.shop, row.pitchprintProjectId), row);
        return row;
      },
      async update(args: unknown) {
        const input = args as { where: { id: string }; data: Record<string, unknown> };
        const current = Array.from(pending.values()).find((row) => row.id === input.where.id)!;
        const row = { ...current, ...input.data, updatedAt: new Date() } as Row;
        pending.set(key(row.shop, row.pitchprintProjectId), row);
        return row;
      },
    },
    async $transaction<T>(work: (transaction: CustomerPitchPrintDesignDatabase) => Promise<T>) {
      return work(database as unknown as CustomerPitchPrintDesignDatabase);
    },
  };
  return {
    database: database as unknown as CustomerPitchPrintDesignDatabase,
    customer,
    pending,
  };
}

const saveInput = {
  pitchprintProjectId: "project_customer_123",
  pitchprintDesignId: "design_customer_123",
  shopifyProductId: "gid://shopify/Product/100",
  shopifyVariantId: "gid://shopify/ProductVariant/101",
  quantity: 2,
  variantSelections: [
    { variantId: "101", quantity: 1, color: "Green", size: "M" },
    { variantId: "102", quantity: 1, color: "Green", size: "L" },
  ],
  previewUrl: "https://pitchprint.io/previews/customer-123.jpg",
};

test("normalizes only the supported project, Shopify and selection fields", () => {
  const normalized = normalizeCustomerPitchPrintSave(saveInput);
  assert.equal(normalized.shopifyProductId, "100");
  assert.equal(normalized.shopifyVariantId, "101");
  assert.deepEqual(JSON.parse(normalized.selectionStateJson), {
    quantity: 2,
    variantSelections: [
      { variantId: "101", quantity: 1, color: "Green", size: "M" },
      { variantId: "102", quantity: 1, color: "Green", size: "L" },
    ],
  });
});

test("guest save stores only a token hash and rotates it safely on retry", async () => {
  const harness = databaseHarness();
  const first = await createPendingCustomerPitchPrintDesign("shop.example", saveInput, harness.database);
  const second = await createPendingCustomerPitchPrintDesign("shop.example", saveInput, harness.database);
  assert.notEqual(first.pendingToken, second.pendingToken);
  assert.equal(harness.pending.size, 1);
  const row = Array.from(harness.pending.values())[0];
  assert.equal(row.tokenHash, pendingTokenHash(second.pendingToken));
  assert.equal(JSON.stringify(row).includes(second.pendingToken), false);
});

test("claim binds the pending project to the verified customer and is retry-safe", async () => {
  const harness = databaseHarness();
  const pending = await createPendingCustomerPitchPrintDesign("shop.example", saveInput, harness.database);
  const first = await claimPendingCustomerPitchPrintDesign(
    "shop.example",
    "gid://shopify/Customer/500",
    pending.pendingToken,
    harness.database,
  );
  const second = await claimPendingCustomerPitchPrintDesign(
    "shop.example",
    "gid://shopify/Customer/500",
    pending.pendingToken,
    harness.database,
  );
  assert.equal(first.pitchprintProjectId, saveInput.pitchprintProjectId);
  assert.equal(second.pitchprintProjectId, saveInput.pitchprintProjectId);
  assert.equal(harness.customer.size, 1);
});

test("a claimed project cannot be attached to a different customer", async () => {
  const harness = databaseHarness();
  const pending = await createPendingCustomerPitchPrintDesign("shop.example", saveInput, harness.database);
  await claimPendingCustomerPitchPrintDesign(
    "shop.example",
    "gid://shopify/Customer/500",
    pending.pendingToken,
    harness.database,
  );
  await assert.rejects(
    claimPendingCustomerPitchPrintDesign(
      "shop.example",
      "gid://shopify/Customer/999",
      pending.pendingToken,
      harness.database,
    ),
    (error: unknown) => error instanceof DomainError && error.code === "DESIGN_OWNERSHIP_CONFLICT" && error.status === 403,
  );
});

test("expired pending projects remain unclaimed for a safe retry message", async () => {
  const harness = databaseHarness();
  const createdAt = new Date("2026-12-04T00:00:00.000Z");
  const pending = await createPendingCustomerPitchPrintDesign(
    "shop.example",
    saveInput,
    harness.database,
    createdAt,
  );
  await assert.rejects(
    claimPendingCustomerPitchPrintDesign(
      "shop.example",
      "gid://shopify/Customer/500",
      pending.pendingToken,
      harness.database,
      new Date("2026-12-04T00:16:00.000Z"),
    ),
    (error: unknown) => error instanceof DomainError && error.code === "PENDING_DESIGN_EXPIRED" && error.status === 410,
  );
  assert.equal(harness.customer.size, 0);
});

test("authenticated saves and latest lookup are customer and product scoped", async () => {
  const harness = databaseHarness();
  await saveAuthenticatedCustomerPitchPrintDesign(
    "shop.example",
    "gid://shopify/Customer/500",
    saveInput,
    harness.database,
  );
  const owned = await latestCustomerPitchPrintDesign(
    "shop.example",
    "gid://shopify/Customer/500",
    "100",
    harness.database,
  );
  const foreign = await latestCustomerPitchPrintDesign(
    "shop.example",
    "gid://shopify/Customer/999",
    "100",
    harness.database,
  );
  assert.equal(owned?.pitchprintProjectId, saveInput.pitchprintProjectId);
  assert.equal(foreign, null);
});
