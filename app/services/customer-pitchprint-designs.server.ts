import { createHash, randomBytes } from "node:crypto";
import db from "../db.server.ts";
import { DomainError, normalizeHttpsUrl } from "./domain.ts";

const PENDING_TTL_MS = 15 * 60 * 1000;
const PITCHPRINT_PREVIEW_HOSTS = ["pitchprint.io", "amazonaws.com"];

type DesignRecord = {
  id: string;
  shop: string;
  customerId: string;
  pitchprintProjectId: string;
  pitchprintDesignId: string;
  shopifyProductId: string;
  shopifyVariantId: string | null;
  selectionStateJson: string;
  previewUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
};

type PendingRecord = {
  id: string;
  shop: string;
  tokenHash: string;
  pitchprintProjectId: string;
  pitchprintDesignId: string;
  shopifyProductId: string;
  shopifyVariantId: string | null;
  selectionStateJson: string;
  previewUrl: string | null;
  expiresAt: Date;
  claimedAt: Date | null;
  claimedCustomerId: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export type CustomerPitchPrintDesignDatabase = {
  customerPitchPrintDesign: {
    findUnique(args: unknown): Promise<DesignRecord | null>;
    findFirst(args: unknown): Promise<DesignRecord | null>;
    create(args: unknown): Promise<DesignRecord>;
    update(args: unknown): Promise<DesignRecord>;
  };
  pendingCustomerPitchPrintDesign: {
    findUnique(args: unknown): Promise<PendingRecord | null>;
    create(args: unknown): Promise<PendingRecord>;
    update(args: unknown): Promise<PendingRecord>;
  };
  $transaction<T>(work: (transaction: CustomerPitchPrintDesignDatabase) => Promise<T>): Promise<T>;
};

export type CustomerPitchPrintSaveInput = {
  pitchprintProjectId?: unknown;
  pitchprintDesignId?: unknown;
  shopifyProductId?: unknown;
  shopifyVariantId?: unknown;
  quantity?: unknown;
  variantSelections?: unknown;
  previewUrl?: unknown;
};

type NormalizedSave = {
  pitchprintProjectId: string;
  pitchprintDesignId: string;
  shopifyProductId: string;
  shopifyVariantId: string | null;
  selectionStateJson: string;
  previewUrl: string | null;
};

function requiredOpaqueId(value: unknown, field: string) {
  const normalized = String(value ?? "").trim();
  if (!/^[A-Za-z0-9][A-Za-z0-9._:-]{2,191}$/.test(normalized)) {
    throw new DomainError("INVALID_PITCHPRINT_IDENTITY", `A valid ${field} is required.`);
  }
  return normalized;
}

function shopifyNumericId(value: unknown, field: string, optional = false) {
  const normalized = String(value ?? "").trim();
  if (!normalized && optional) return null;
  const match = normalized.match(/(?:^|\/)(\d+)$/);
  if (!match) throw new DomainError("INVALID_SHOPIFY_ID", `A valid ${field} is required.`);
  return match[1];
}

function normalizeQuantity(value: unknown) {
  const quantity = Number(value ?? 1);
  if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 1000) {
    throw new DomainError("INVALID_QUANTITY", "Quantity must be between 1 and 1000.");
  }
  return quantity;
}

function shortText(value: unknown) {
  return String(value ?? "").trim().slice(0, 100);
}

function normalizeVariantSelections(value: unknown) {
  if (!Array.isArray(value)) return [];
  if (value.length > 100) {
    throw new DomainError("TOO_MANY_VARIANT_SELECTIONS", "Too many variant selections were supplied.");
  }
  return value.map((selection) => {
    if (!selection || typeof selection !== "object" || Array.isArray(selection)) {
      throw new DomainError("INVALID_VARIANT_SELECTION", "A variant selection is invalid.");
    }
    const item = selection as Record<string, unknown>;
    return {
      variantId: shopifyNumericId(item.variantId ?? item.variantGid, "variant ID"),
      quantity: normalizeQuantity(item.quantity),
      color: shortText(item.color),
      size: shortText(item.size),
    };
  });
}

export function normalizeCustomerPitchPrintSave(input: CustomerPitchPrintSaveInput): NormalizedSave {
  const previewValue = String(input.previewUrl ?? "").trim();
  return {
    pitchprintProjectId: requiredOpaqueId(input.pitchprintProjectId, "PitchPrint project ID"),
    pitchprintDesignId: requiredOpaqueId(input.pitchprintDesignId, "PitchPrint design ID"),
    shopifyProductId: shopifyNumericId(input.shopifyProductId, "product ID")!,
    shopifyVariantId: shopifyNumericId(input.shopifyVariantId, "variant ID", true),
    selectionStateJson: JSON.stringify({
      quantity: normalizeQuantity(input.quantity),
      variantSelections: normalizeVariantSelections(input.variantSelections),
    }),
    previewUrl: previewValue
      ? normalizeHttpsUrl(previewValue, PITCHPRINT_PREVIEW_HOSTS)
      : null,
  };
}

export function pendingTokenHash(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function publicDesign(record: DesignRecord) {
  let selectionState: unknown = {};
  try {
    selectionState = JSON.parse(record.selectionStateJson);
  } catch {
    selectionState = {};
  }
  return {
    pitchprintProjectId: record.pitchprintProjectId,
    pitchprintDesignId: record.pitchprintDesignId,
    shopifyProductId: record.shopifyProductId,
    shopifyVariantId: record.shopifyVariantId,
    selectionState,
    previewUrl: record.previewUrl,
    updatedAt: record.updatedAt.toISOString(),
  };
}

async function persistOwnedDesign(
  database: CustomerPitchPrintDesignDatabase,
  shop: string,
  customerId: string,
  save: NormalizedSave,
) {
  const existing = await database.customerPitchPrintDesign.findUnique({
    where: { shop_pitchprintProjectId: { shop, pitchprintProjectId: save.pitchprintProjectId } },
  });
  if (existing && existing.customerId !== customerId) {
    throw new DomainError("DESIGN_OWNERSHIP_CONFLICT", "This saved design belongs to another customer.", 403);
  }
  const data = { shop, customerId, ...save };
  return existing
    ? database.customerPitchPrintDesign.update({ where: { id: existing.id }, data })
    : database.customerPitchPrintDesign.create({ data });
}

export async function saveAuthenticatedCustomerPitchPrintDesign(
  shop: string,
  customerId: string,
  input: CustomerPitchPrintSaveInput,
  database: CustomerPitchPrintDesignDatabase = db as unknown as CustomerPitchPrintDesignDatabase,
) {
  const saved = await persistOwnedDesign(database, shop, customerId, normalizeCustomerPitchPrintSave(input));
  return publicDesign(saved);
}

export async function createPendingCustomerPitchPrintDesign(
  shop: string,
  input: CustomerPitchPrintSaveInput,
  database: CustomerPitchPrintDesignDatabase = db as unknown as CustomerPitchPrintDesignDatabase,
  now = new Date(),
) {
  const save = normalizeCustomerPitchPrintSave(input);
  const existingOwned = await database.customerPitchPrintDesign.findUnique({
    where: { shop_pitchprintProjectId: { shop, pitchprintProjectId: save.pitchprintProjectId } },
  });
  if (existingOwned) {
    throw new DomainError("CUSTOMER_LOGIN_REQUIRED", "Please sign in to continue with this saved design.", 401);
  }
  const rawToken = randomBytes(32).toString("base64url");
  const expiresAt = new Date(now.getTime() + PENDING_TTL_MS);
  const existingPending = await database.pendingCustomerPitchPrintDesign.findUnique({
    where: { shop_pitchprintProjectId: { shop, pitchprintProjectId: save.pitchprintProjectId } },
  });
  if (existingPending?.claimedCustomerId) {
    throw new DomainError("CUSTOMER_LOGIN_REQUIRED", "Please sign in to continue with this saved design.", 401);
  }
  const data = {
    shop,
    tokenHash: pendingTokenHash(rawToken),
    ...save,
    expiresAt,
    claimedAt: null,
    claimedCustomerId: null,
  };
  if (existingPending) {
    await database.pendingCustomerPitchPrintDesign.update({
      where: { id: existingPending.id },
      data,
    });
  } else {
    await database.pendingCustomerPitchPrintDesign.create({ data });
  }
  return { pendingToken: rawToken, expiresAt: expiresAt.toISOString() };
}

export async function claimPendingCustomerPitchPrintDesign(
  shop: string,
  customerId: string,
  pendingToken: string,
  database: CustomerPitchPrintDesignDatabase = db as unknown as CustomerPitchPrintDesignDatabase,
  now = new Date(),
) {
  const token = String(pendingToken ?? "").trim();
  if (!/^[A-Za-z0-9_-]{32,128}$/.test(token)) {
    throw new DomainError("INVALID_PENDING_DESIGN_TOKEN", "The pending design token is invalid.");
  }
  return database.$transaction(async (transaction) => {
    const pending = await transaction.pendingCustomerPitchPrintDesign.findUnique({
      where: { tokenHash: pendingTokenHash(token) },
    });
    if (!pending || pending.shop !== shop) {
      throw new DomainError("PENDING_DESIGN_NOT_FOUND", "The pending design could not be found.", 404);
    }
    if (pending.expiresAt.getTime() <= now.getTime()) {
      throw new DomainError("PENDING_DESIGN_EXPIRED", "The pending design has expired.", 410);
    }
    if (pending.claimedCustomerId && pending.claimedCustomerId !== customerId) {
      throw new DomainError("DESIGN_OWNERSHIP_CONFLICT", "This saved design belongs to another customer.", 403);
    }
    const saved = await persistOwnedDesign(transaction, shop, customerId, {
      pitchprintProjectId: pending.pitchprintProjectId,
      pitchprintDesignId: pending.pitchprintDesignId,
      shopifyProductId: pending.shopifyProductId,
      shopifyVariantId: pending.shopifyVariantId,
      selectionStateJson: pending.selectionStateJson,
      previewUrl: pending.previewUrl,
    });
    if (!pending.claimedAt) {
      await transaction.pendingCustomerPitchPrintDesign.update({
        where: { id: pending.id },
        data: { claimedAt: now, claimedCustomerId: customerId },
      });
    }
    return publicDesign(saved);
  });
}

export async function latestCustomerPitchPrintDesign(
  shop: string,
  customerId: string,
  shopifyProductId: unknown,
  database: CustomerPitchPrintDesignDatabase = db as unknown as CustomerPitchPrintDesignDatabase,
) {
  const productId = shopifyNumericId(shopifyProductId, "product ID")!;
  const saved = await database.customerPitchPrintDesign.findFirst({
    where: { shop, customerId, shopifyProductId: productId },
    orderBy: { updatedAt: "desc" },
  });
  return saved ? publicDesign(saved) : null;
}
