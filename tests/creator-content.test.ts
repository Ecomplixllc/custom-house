import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  listFeaturedCreatorAdminState,
  loadPublicCreatorContent,
  saveFeaturedCreatorOrder,
} from "../app/services/creator-content.server.ts";
import {
  creatorContentCombinedMatch,
  creatorContentHtml,
  creatorContentPaginationModel,
  parseProxyRoute,
} from "../app/services/storefront-proxy.server.ts";

type AdminContentDb = Parameters<typeof listFeaturedCreatorAdminState>[2];
type PublicContentClient = Parameters<typeof loadPublicCreatorContent>[1];
type PublicContentDb = Parameters<typeof loadPublicCreatorContent>[2];

type CreatorRow = {
  id: string;
  shop: string;
  displayName: string;
  handle: string;
  status: string;
  categoriesJson: string;
  profileImageUrl: string | null;
  marketplaceCollection: {
    status: string;
    publicHandle: string;
    displayName: string;
  } | null;
  creatorProducts: Array<{ status: string }>;
};

function fakeFeaturedDb() {
  const creators: CreatorRow[] = [
    {
      id: "creator-a",
      shop: "shop.myshopify.com",
      displayName: "Alpha Creator",
      handle: "alpha-internal",
      status: "APPROVED",
      categoriesJson: '["Streetwear","Art & Design"]',
      profileImageUrl: "https://cdn.example.com/alpha.jpg",
      marketplaceCollection: {
        status: "ACTIVE",
        publicHandle: "alpha-a1b2c",
        displayName: "Alpha Designs",
      },
      creatorProducts: [{ status: "PUBLISHED" }],
    },
    {
      id: "creator-b",
      shop: "shop.myshopify.com",
      displayName: "Beta Creator",
      handle: "beta-internal",
      status: "APPROVED",
      categoriesJson: '["Music"]',
      profileImageUrl: null,
      marketplaceCollection: {
        status: "ACTIVE",
        publicHandle: "beta-b1c2d",
        displayName: "Beta Designs",
      },
      creatorProducts: [{ status: "PUBLISHED" }],
    },
    {
      id: "creator-suspended",
      shop: "shop.myshopify.com",
      displayName: "Suspended Creator",
      handle: "suspended",
      status: "SUSPENDED",
      categoriesJson: "[]",
      profileImageUrl: null,
      marketplaceCollection: {
        status: "SUSPENDED",
        publicHandle: "suspended-a1b2c",
        displayName: "Suspended Designs",
      },
      creatorProducts: [{ status: "PUBLISHED" }],
    },
    {
      id: "creator-other-shop",
      shop: "other.myshopify.com",
      displayName: "Other Shop Creator",
      handle: "other",
      status: "APPROVED",
      categoriesJson: "[]",
      profileImageUrl: null,
      marketplaceCollection: {
        status: "ACTIVE",
        publicHandle: "other-a1b2c",
        displayName: "Other Designs",
      },
      creatorProducts: [{ status: "PUBLISHED" }],
    },
  ];
  const featured: Array<{
    id: string;
    shop: string;
    creatorId: string;
    position: number;
  }> = [];

  const eligible = (creator: CreatorRow, shop: string) =>
    creator.shop === shop &&
    creator.status === "APPROVED" &&
    creator.marketplaceCollection?.status === "ACTIVE" &&
    creator.creatorProducts.some((product) => product.status === "PUBLISHED");

  const db = {
    creators,
    featured,
    creator: {
      async findMany(args: Record<string, unknown>) {
        const where = (args.where || {}) as {
          shop?: string;
          id?: { in?: string[] };
          OR?: Array<{ displayName?: { contains?: string } }>;
        };
        const shop = String(where.shop || "");
        const ids = where.id?.in;
        const query = String(where.OR?.[0]?.displayName?.contains || "").toLowerCase();
        const results = creators
          .filter((creator) => eligible(creator, shop))
          .filter((creator) => !ids || ids.includes(creator.id))
          .filter((creator) => !query || `${creator.displayName} ${creator.handle}`.toLowerCase().includes(query))
          .map((creator) => ({
            id: creator.id,
            displayName: creator.displayName,
            handle: creator.handle,
            categoriesJson: creator.categoriesJson,
            profileImageUrl: creator.profileImageUrl,
            marketplaceCollection: creator.marketplaceCollection,
            _count: { creatorProducts: creator.creatorProducts.filter((product) => product.status === "PUBLISHED").length },
          }));
        return typeof args.take === "number" ? results.slice(0, args.take) : results;
      },
    },
    featuredCreator: {
      async findMany(args: Record<string, unknown>) {
        const where = (args.where || {}) as { shop?: string };
        return featured
          .filter((item) => item.shop === where.shop)
          .sort((left, right) => left.position - right.position)
          .map((item) => ({
            ...item,
            creator: creators.find((creator) => creator.id === item.creatorId),
          }));
      },
      async deleteMany(args: Record<string, unknown>) {
        const where = (args.where || {}) as { shop?: string };
        for (let index = featured.length - 1; index >= 0; index -= 1) {
          if (featured[index]?.shop === where.shop) featured.splice(index, 1);
        }
      },
      async createMany(args: Record<string, unknown>) {
        const data = args.data as Array<{ shop: string; creatorId: string; position: number }>;
        featured.push(...data.map((item, index) => ({ id: `featured-${index}`, ...item })));
      },
    },
    async $transaction(callback: (transaction: unknown) => Promise<unknown>) {
      return callback(db);
    },
  };
  return db;
}

test("FeaturedCreator schema stores only shop-scoped ordered curation", () => {
  const schema = readFileSync("prisma/schema.prisma", "utf8");
  const migration = readFileSync(
    "prisma/migrations/20261112000000_featured_creators/migration.sql",
    "utf8",
  );

  assert.match(schema, /model FeaturedCreator \{/);
  assert.match(schema, /creatorId\s+String/);
  assert.match(schema, /position\s+Int/);
  assert.match(schema, /@@unique\(\[shop, creatorId\]\)/);
  assert.match(migration, /CREATE TABLE "FeaturedCreator"/);
  assert.match(migration, /ON DELETE CASCADE/);
});

test("admin state exposes only approved Creators with active public published work", async () => {
  const db = fakeFeaturedDb();
  const result = await listFeaturedCreatorAdminState(
    "shop.myshopify.com",
    "creator",
    db as unknown as AdminContentDb,
  );

  assert.deepEqual(result.candidates.map((creator) => creator.id), ["creator-a", "creator-b"]);
  assert.deepEqual(result.selected, []);
  assert.equal(result.candidates[0]?.publicHandle, "alpha-a1b2c");
});

test("admin save persists exact featured ordering and supports removal", async () => {
  const db = fakeFeaturedDb();

  await saveFeaturedCreatorOrder(
    "shop.myshopify.com",
    ["creator-b", "creator-a"],
    db as unknown as AdminContentDb,
  );
  assert.deepEqual(
    db.featured.map((item) => [item.creatorId, item.position]),
    [["creator-b", 0], ["creator-a", 1]],
  );

  await saveFeaturedCreatorOrder(
    "shop.myshopify.com",
    ["creator-a"],
    db as unknown as AdminContentDb,
  );
  assert.deepEqual(
    db.featured.map((item) => [item.creatorId, item.position]),
    [["creator-a", 0]],
  );
});

test("admin save rejects duplicates, suspended Creators, and cross-shop IDs before writing", async () => {
  const db = fakeFeaturedDb();
  await saveFeaturedCreatorOrder("shop.myshopify.com", ["creator-a"], db as unknown as AdminContentDb);

  await assert.rejects(
    () => saveFeaturedCreatorOrder("shop.myshopify.com", ["creator-a", "creator-a"], db as unknown as AdminContentDb),
    /only once/i,
  );
  await assert.rejects(
    () => saveFeaturedCreatorOrder("shop.myshopify.com", ["creator-suspended"], db as unknown as AdminContentDb),
    /approved Creator/i,
  );
  await assert.rejects(
    () => saveFeaturedCreatorOrder("shop.myshopify.com", ["creator-other-shop"], db as unknown as AdminContentDb),
    /approved Creator/i,
  );
  assert.deepEqual(db.featured.map((item) => item.creatorId), ["creator-a"]);
});

test("stale featured records are suppressed when a Creator becomes suspended", async () => {
  const db = fakeFeaturedDb();
  await saveFeaturedCreatorOrder("shop.myshopify.com", ["creator-a"], db as unknown as AdminContentDb);
  db.creators[0]!.status = "SUSPENDED";
  db.creators[0]!.marketplaceCollection!.status = "SUSPENDED";

  const state = await listFeaturedCreatorAdminState(
    "shop.myshopify.com",
    "",
    db as unknown as AdminContentDb,
  );
  assert.deepEqual(state.selected, []);
});

test("featured ordering remains visible when an eligible Creator is outside the candidate page", async () => {
  const db = fakeFeaturedDb();
  for (let index = 0; index < 105; index += 1) {
    db.creators.push({
      id: `creator-extra-${String(index).padStart(3, "0")}`,
      shop: "shop.myshopify.com",
      displayName: `Extra Creator ${String(index).padStart(3, "0")}`,
      handle: `extra-${index}`,
      status: "APPROVED",
      categoriesJson: "[]",
      profileImageUrl: null,
      marketplaceCollection: {
        status: "ACTIVE",
        publicHandle: `extra-${index}-public`,
        displayName: `Extra ${index}`,
      },
      creatorProducts: [{ status: "PUBLISHED" }],
    });
  }
  const selectedId = "creator-extra-104";
  await saveFeaturedCreatorOrder(
    "shop.myshopify.com",
    [selectedId],
    db as unknown as AdminContentDb,
  );

  const state = await listFeaturedCreatorAdminState(
    "shop.myshopify.com",
    "",
    db as unknown as AdminContentDb,
  );

  assert.equal(state.candidates.length, 100);
  assert.deepEqual(state.selected.map((creator) => creator.id), [selectedId]);
});

test("Creator Content Admin route is authenticated and manages ordered Featured Creators", () => {
  const route = readFileSync("app/routes/app.creator-content.tsx", "utf8");
  const navigation = readFileSync("app/routes/app.tsx", "utf8");

  assert.match(route, /authenticate\.admin\(request\)/);
  assert.match(route, /listFeaturedCreatorAdminState/);
  assert.match(route, /saveFeaturedCreatorOrder/);
  assert.match(route, /name="creatorIds"/);
  assert.match(route, /admin\.generated\.creator_content\.up_6d58160/);
  assert.match(route, /admin\.generated\.creator_content\.down_ea46fb7/);
  assert.match(route, /admin\.generated\.creator_content\.remove_e963907/);
  assert.match(route, /admin\.generated\.creator_content\.search_approved_creators_/);
  assert.match(route, /admin\.generated\.creator_content\.build_the_featured_creators_lineup_/);
  assert.match(route, /featured-creator-order/);
  assert.match(route, /admin\.generated\.creator_content\.save_featured_lineup_/);
  assert.match(navigation, /localizedHref\("\/app\/creator-content"\)/);
  assert.match(navigation, /t\("admin\.nav\.creatorContent"\)/);
  const localeSource = readFileSync("app/services/localization.ts", "utf8");
  assert.match(localeSource, /"admin\.nav\.creatorContent": "Creator Content"/);
  assert.match(localeSource, /"admin\.nav\.creatorContent": "Creator-innehåll"/);
});

function fakePublicDiscovery(options: {
  invalidateBeta?: boolean;
  legacyBeta?: boolean;
  legacyGlobalOnly?: boolean;
  disableDtf?: boolean;
  prolificAlpha?: boolean;
  appProxyOnly?: boolean;
  profileImageMode?: "resolved" | "unresolved";
  optOutBeta?: boolean;
  hideAlpha?: boolean;
} = {}) {
  const adminDb = fakeFeaturedDb();
  if (options.profileImageMode) {
    adminDb.creators[0]!.profileImageUrl = "gid://shopify/MediaImage/777";
    adminDb.creators[1]!.profileImageUrl = "https://cdn.example.com/beta.jpg";
  }
  adminDb.featured.push(
    { id: "featured-1", shop: "shop.myshopify.com", creatorId: "creator-b", position: 0 },
    { id: "featured-2", shop: "shop.myshopify.com", creatorId: "creator-a", position: 1 },
  );
  const products = [
    {
      id: "creator-product-a",
      shop: "shop.myshopify.com",
      creatorId: "creator-a",
      title: "Alpha Art Tee",
      description: "A fixed Alpha design",
      baseProductTitle: "T-shirt",
      previewUrl: "https://cdn.example.com/alpha-product.png",
      previewUrls: "[]",
      status: "PUBLISHED",
      publishedAt: new Date("2026-11-11T00:00:00.000Z"),
      updatedAt: new Date("2026-11-11T00:00:00.000Z"),
      shopifyProductId: "gid://shopify/Product/100",
      publishedShopifyProductId: "gid://shopify/Product/900",
      creatorPricingMode: "BAKED_IN_V1",
      creatorContentOptIn: true,
      creatorContentTags: ["Streetwear", "Art & Design"],
      creatorContentHiddenByAdmin: Boolean(options.hideAlpha),
      designVariantSelectionsJson: JSON.stringify({ fixedColor: "Black" }),
      creator: adminDb.creators[0],
    },
    {
      id: "creator-product-b",
      shop: "shop.myshopify.com",
      creatorId: "creator-b",
      title: "Beta Sound Hoodie",
      description: "A fixed Beta design",
      baseProductTitle: "Hoodie",
      previewUrl: "https://cdn.example.com/beta-product.png",
      previewUrls: "[]",
      status: "PUBLISHED",
      publishedAt: new Date("2026-11-12T00:00:00.000Z"),
      updatedAt: new Date("2026-11-12T00:00:00.000Z"),
      shopifyProductId: "gid://shopify/Product/200",
      publishedShopifyProductId: "gid://shopify/Product/901",
      creatorPricingMode: options.legacyBeta ? null : "BAKED_IN_V1",
      creatorContentOptIn: !options.optOutBeta,
      creatorContentTags: ["Music"],
      creatorContentHiddenByAdmin: false,
      designVariantSelectionsJson: JSON.stringify(options.legacyBeta
        ? { fixedColor: "White", productionMethod: "DTF", placementCount: 2 }
        : { fixedColor: "White" }),
      creator: adminDb.creators[1],
    },
    {
      id: "creator-product-invalid",
      shop: "shop.myshopify.com",
      creatorId: "creator-a",
      title: "Invalid Product",
      description: null,
      baseProductTitle: "T-shirt",
      previewUrl: null,
      previewUrls: "[]",
      status: "PUBLISHED",
      publishedAt: new Date("2026-11-10T00:00:00.000Z"),
      updatedAt: new Date("2026-11-10T00:00:00.000Z"),
      shopifyProductId: "gid://shopify/Product/300",
      publishedShopifyProductId: "gid://shopify/Product/902",
      creatorPricingMode: "BAKED_IN_V1",
      creatorContentOptIn: true,
      creatorContentTags: ["Hidden"],
      creatorContentHiddenByAdmin: false,
      designVariantSelectionsJson: JSON.stringify({ fixedColor: "Black" }),
      creator: adminDb.creators[0],
    },
  ];
  if (options.prolificAlpha) {
    const extras = Array.from({ length: 100 }, (_, index) => ({
      ...products[0]!,
      id: `creator-product-alpha-${index}`,
      title: `Alpha Drop ${index}`,
      publishedAt: new Date(`2026-12-${String((index % 28) + 1).padStart(2, "0")}T00:00:00.000Z`),
      updatedAt: new Date(`2026-12-${String((index % 28) + 1).padStart(2, "0")}T00:00:00.000Z`),
      publishedShopifyProductId: `gid://shopify/Product/${1000 + index}`,
    }));
    products.unshift(...extras);
  }
  const db = {
    ...adminDb,
    creatorProduct: {
      async findMany(args: Record<string, unknown>) {
        const where = args.where as { creatorId?: string } | undefined;
        const skip = typeof args.skip === "number" ? args.skip : 0;
        const take = typeof args.take === "number" ? args.take : products.length;
        const matches = where?.creatorId
          ? products.filter((product) => product.creatorId === where.creatorId)
          : products;
        return matches.slice(skip, skip + take);
      },
    },
    publicProductProductionPricing: {
      async findUnique(args: Record<string, unknown>) {
        if (!options.legacyBeta) return null;
        const where = args.where as { shopKey_shopifyProductId?: { shopifyProductId?: string } };
        return !options.legacyGlobalOnly && where.shopKey_shopifyProductId?.shopifyProductId === "gid://shopify/Product/200"
          ? this.findMany().then((rows) => rows[0] || null)
          : null;
      },
      async findMany() {
        if (!options.legacyBeta) return [];
        const decimal = (value: string) => ({ toFixed: () => value });
        return [{
          id: "pricing-beta",
          shopKey: "shop.myshopify.com",
          shopifyProductId: options.legacyGlobalOnly
            ? "customhouse:creator-products"
            : "gid://shopify/Product/200",
          currency: "SEK",
          methodConfigurations: {
            version: 2,
            methods: { DTF: { enabled: true, surcharge: "25.00", feeVariantId: null } },
          },
          embroiderySurcharge: decimal("0.00"),
          embroideryTextSurcharge: decimal("0.00"),
          embroideryImageSurcharge: decimal("0.00"),
          dtfSurcharge: decimal("25.00"),
          dtgSurcharge: decimal("0.00"),
          embroideryFeeVariantId: null,
          embroideryTextFeeVariantId: null,
          embroideryImageFeeVariantId: null,
          dtfFeeVariantId: null,
          dtgFeeVariantId: null,
        }];
      },
    },
    productionMethodSetting: {
      async findMany() {
        return options.disableDtf
          ? [{ method: "DTF", label: "DTF printing", enabled: false }]
          : [];
      },
    },
  };
  const requests: Array<{ query: string; variables: Record<string, unknown> }> = [];
  const shopify = {
    async request<T>(query: string, variables: Record<string, unknown>) {
      requests.push({ query, variables });
      if (query.includes("CreatorContentProfileImages")) {
        return {
          nodes: options.profileImageMode === "resolved"
            ? [{
                id: "gid://shopify/MediaImage/777",
                image: { url: "https://cdn.shopify.com/alpha-profile.jpg" },
              }]
            : [null],
        } as T;
      }
      const nodes = [
          {
            id: "gid://shopify/Product/900",
            title: "Alpha Art Tee",
            handle: "alpha-art-tee",
            status: "ACTIVE",
            onlineStoreUrl: options.appProxyOnly
              ? null
              : "https://shop.example.com/products/alpha-art-tee",
            origin: { value: "creator" },
            mode: { value: "buy_only" },
            designStatus: { value: "published" },
            creatorProductId: { value: "creator-product-a" },
            priceRangeV2: {
              minVariantPrice: { amount: "249.00", currencyCode: "SEK" },
              maxVariantPrice: { amount: "999.00", currencyCode: "SEK" },
            },
            variants: {
              nodes: [
                { id: "gid://shopify/ProductVariant/1", availableForSale: true, price: "249.00", selectedOptions: [{ name: "Size", value: "S" }, { name: "Color", value: "Black" }] },
                { id: "gid://shopify/ProductVariant/2", availableForSale: false, price: "249.00", selectedOptions: [{ name: "Size", value: "M" }, { name: "Color", value: "Black" }] },
                { id: "gid://shopify/ProductVariant/4", availableForSale: true, price: "999.00", selectedOptions: [{ name: "Size", value: "S" }, { name: "Color", value: "Blue" }] },
              ],
            },
          },
          {
            id: options.legacyBeta ? "gid://shopify/Product/200" : "gid://shopify/Product/901",
            title: "Beta Sound Hoodie",
            handle: "beta-sound-hoodie",
            status: options.invalidateBeta ? "DRAFT" : "ACTIVE",
            onlineStoreUrl: options.invalidateBeta || options.appProxyOnly
              ? null
              : "https://shop.example.com/products/beta-sound-hoodie",
            origin: { value: "creator" },
            mode: { value: "buy_only" },
            designStatus: { value: "published" },
            creatorProductId: { value: "creator-product-b" },
            priceRangeV2: {
              minVariantPrice: { amount: "499.00", currencyCode: "SEK" },
              maxVariantPrice: { amount: "499.00", currencyCode: "SEK" },
            },
            variants: {
              nodes: [
                { id: "gid://shopify/ProductVariant/3", availableForSale: true, price: "499.00", selectedOptions: [{ name: "Size", value: "L" }, { name: "Color", value: "White" }] },
              ],
            },
          },
          {
            id: "gid://shopify/Product/902",
            title: "Invalid Product",
            handle: "invalid-product",
            status: "DRAFT",
            onlineStoreUrl: null,
            origin: { value: "creator" },
            mode: { value: "customizable" },
            designStatus: { value: "draft" },
            creatorProductId: { value: "creator-product-invalid" },
            priceRangeV2: {
              minVariantPrice: { amount: "100.00", currencyCode: "SEK" },
              maxVariantPrice: { amount: "100.00", currencyCode: "SEK" },
            },
            variants: { nodes: [] },
          },
        ];
      const requestedIds = Array.isArray(variables.ids) ? variables.ids : [];
      const knownIds = new Set(nodes.map((node) => node.id));
      const generatedNodes = requestedIds
        .filter((id): id is string => typeof id === "string" && !knownIds.has(id))
        .flatMap((id) => {
          const record = products.find((product) =>
            (product.creatorPricingMode === "BAKED_IN_V1" && product.publishedShopifyProductId
              ? product.publishedShopifyProductId
              : product.shopifyProductId) === id,
          );
          return record
            ? [{
                id,
                title: record.title,
                handle: record.id,
                status: "ACTIVE",
                productType: record.baseProductTitle,
                onlineStoreUrl: options.appProxyOnly
                  ? null
                  : `https://shop.example.com/products/${record.id}`,
                origin: { value: "creator" },
                mode: { value: "buy_only" },
                designStatus: { value: "published" },
                creatorProductId: { value: record.id },
                priceRangeV2: {
                  minVariantPrice: { amount: "249.00", currencyCode: "SEK" },
                  maxVariantPrice: { amount: "249.00", currencyCode: "SEK" },
                },
                variants: { nodes: [{
                  id: `${id}/variant`,
                  availableForSale: true,
                  price: "249.00",
                  selectedOptions: [{ name: "Color", value: "Black" }],
                }] },
              }]
            : [];
        });
      return {
        nodes: [
          ...nodes.filter((node) => requestedIds.includes(node.id)),
          ...generatedNodes,
        ],
      } as T;
    },
  };
  return { db, shopify, requests };
}

test("public Creator Content uses one batched Shopify query and canonical routes", async () => {
  const { db, shopify, requests } = fakePublicDiscovery();
  const result = await loadPublicCreatorContent(
    "shop.myshopify.com",
    shopify as unknown as PublicContentClient,
    db as unknown as PublicContentDb,
  );

  assert.equal(requests.length, 2);
  const productRequest = requests.find((request) => request.query.includes("CreatorContentProducts"))!;
  assert.match(productRequest.query, /nodes\(ids: \$ids\)/);
  assert.deepEqual(productRequest.variables.ids, [
    "gid://shopify/Product/900",
    "gid://shopify/Product/901",
    "gid://shopify/Product/902",
  ]);
  assert.deepEqual(result.featuredCreators.map((creator) => creator.id), ["creator-b", "creator-a"]);
  assert.deepEqual(result.products.map((product) => product.id), ["creator-product-b", "creator-product-a"]);
  assert.equal(result.products[0]!.creatorUrl, "/apps/customhouse/creators/beta-b1c2d");
  assert.equal(result.products[0]!.viewUrl, "/apps/customhouse/creators/beta-b1c2d/products/creator-product-b");
});

test("public Creator Content includes active buy-only products routed through the app proxy", async () => {
  const { db, shopify } = fakePublicDiscovery({ appProxyOnly: true });
  const result = await loadPublicCreatorContent(
    "shop.myshopify.com",
    shopify as unknown as PublicContentClient,
    db as unknown as PublicContentDb,
  );

  assert.deepEqual(result.featuredCreators.map((creator) => creator.id), ["creator-b", "creator-a"]);
  assert.deepEqual(result.products.map((product) => product.id), ["creator-product-b", "creator-product-a"]);
  assert.equal(result.products.every((product) => product.viewUrl.startsWith("/apps/customhouse/creators/")), true);
});

test("public Creator Content resolves stored Shopify profile images without exposing GIDs", async () => {
  const { db, shopify, requests } = fakePublicDiscovery({ profileImageMode: "resolved" });
  const result = await loadPublicCreatorContent(
    "shop.myshopify.com",
    shopify as unknown as PublicContentClient,
    db as unknown as PublicContentDb,
  );

  const alpha = result.featuredCreators.find((creator) => creator.id === "creator-a")!;
  const beta = result.featuredCreators.find((creator) => creator.id === "creator-b")!;
  const alphaProduct = result.products.find((product) => product.creatorId === "creator-a")!;
  const profileRequest = requests.find((request) => request.query.includes("CreatorContentProfileImages"))!;

  assert.equal(alpha.profileImageUrl, "https://cdn.shopify.com/alpha-profile.jpg");
  assert.equal(alphaProduct.creatorAvatarUrl, "https://cdn.shopify.com/alpha-profile.jpg");
  assert.equal(beta.profileImageUrl, "https://cdn.example.com/beta.jpg");
  assert.deepEqual(profileRequest.variables.ids, ["gid://shopify/MediaImage/777"]);
});

test("public Creator Content falls back safely when a Shopify profile image cannot resolve", async () => {
  const { db, shopify } = fakePublicDiscovery({ profileImageMode: "unresolved" });
  const result = await loadPublicCreatorContent(
    "shop.myshopify.com",
    shopify as unknown as PublicContentClient,
    db as unknown as PublicContentDb,
  );

  const alpha = result.featuredCreators.find((creator) => creator.id === "creator-a")!;
  const alphaProduct = result.products.find((product) => product.creatorId === "creator-a")!;
  assert.equal(alpha.profileImageUrl, null);
  assert.equal(alphaProduct.creatorAvatarUrl, null);
});

test("public Creator Content paginates DB rows and exposes a continuation offset", async () => {
  const { db, shopify, requests } = fakePublicDiscovery();
  const first = await loadPublicCreatorContent(
    "shop.myshopify.com",
    shopify as unknown as PublicContentClient,
    db as unknown as PublicContentDb,
    { offset: 0, limit: 1 },
  );
  const second = await loadPublicCreatorContent(
    "shop.myshopify.com",
    shopify as unknown as PublicContentClient,
    db as unknown as PublicContentDb,
    { offset: first.nextOffset || 0, limit: 1 },
  );

  assert.deepEqual(first.products.map((product) => product.id), ["creator-product-a"]);
  assert.deepEqual(first.featuredCreators.map((creator) => creator.id), ["creator-b", "creator-a"]);
  assert.equal(first.hasMore, true);
  assert.equal(first.nextOffset, 1);
  assert.deepEqual(second.products.map((product) => product.id), ["creator-product-b"]);
  assert.equal(requests.length, 4);
  const productRequests = requests.filter((request) => request.query.includes("CreatorContentProducts"));
  assert.equal((productRequests[0]!.variables.ids as string[]).includes("gid://shopify/Product/900"), true);
  assert.equal((productRequests[1]!.variables.ids as string[]).includes("gid://shopify/Product/901"), true);
});

test("public Creator Content exposes real price and variant facets only", async () => {
  const { db, shopify } = fakePublicDiscovery();
  const result = await loadPublicCreatorContent(
    "shop.myshopify.com",
    shopify as unknown as PublicContentClient,
    db as unknown as PublicContentDb,
  );
  const alpha = result.products.find((product) => product.id === "creator-product-a")!;

  assert.deepEqual(alpha.price, { min: 249, max: 249, currencyCode: "SEK" });
  assert.deepEqual(alpha.sizes, ["S", "M"]);
  assert.deepEqual(alpha.colors, ["Black"]);
  assert.equal(alpha.available, true);
  assert.deepEqual(result.filters.productTypes, ["Hoodie", "T-shirt"]);
  assert.deepEqual(result.filters.colors, ["Black", "White"]);
  assert.deepEqual(result.filters.sizes, ["S", "M", "L"]);
  assert.deepEqual(result.categories, ["Art & Design", "Music", "Streetwear"]);
  assert.deepEqual(result.filters.tags, ["Art & Design", "Music", "Streetwear"]);
  assert.deepEqual(alpha.creatorContentTags, ["Streetwear", "Art & Design"]);
});

test("public Creator Content requires creator opt-in and honors the admin hide override", async () => {
  const optedOut = fakePublicDiscovery({ optOutBeta: true });
  const optedOutResult = await loadPublicCreatorContent(
    "shop.myshopify.com",
    optedOut.shopify as unknown as PublicContentClient,
    optedOut.db as unknown as PublicContentDb,
  );
  assert.equal(optedOutResult.products.some((product) => product.id === "creator-product-b"), false);

  const adminHidden = fakePublicDiscovery({ hideAlpha: true });
  const adminHiddenResult = await loadPublicCreatorContent(
    "shop.myshopify.com",
    adminHidden.shopify as unknown as PublicContentClient,
    adminHidden.db as unknown as PublicContentDb,
  );
  assert.equal(adminHiddenResult.products.some((product) => product.id === "creator-product-a"), false);
});

test("legacy Creator Content prices include the configured production surcharge", async () => {
  const { db, shopify, requests } = fakePublicDiscovery({ legacyBeta: true });
  const result = await loadPublicCreatorContent(
    "shop.myshopify.com",
    shopify as unknown as PublicContentClient,
    db as unknown as PublicContentDb,
  );
  const beta = result.products.find((product) => product.id === "creator-product-b")!;

  assert.deepEqual(beta.price, { min: 549, max: 549, currencyCode: "SEK" });
  assert.equal((requests[0]!.variables.ids as string[]).includes("gid://shopify/Product/200"), true);
  assert.equal((requests[0]!.variables.ids as string[]).includes("gid://shopify/Product/901"), false);
});

test("legacy Creator Content requires product-specific enabled production pricing", async () => {
  for (const options of [
    { legacyBeta: true, legacyGlobalOnly: true },
    { legacyBeta: true, disableDtf: true },
  ]) {
    const { db, shopify } = fakePublicDiscovery(options);
    const result = await loadPublicCreatorContent(
      "shop.myshopify.com",
      shopify as unknown as PublicContentClient,
      db as unknown as PublicContentDb,
    );

    assert.equal(result.products.some((product) => product.id === "creator-product-b"), false);
    assert.equal(result.featuredCreators.some((creator) => creator.id === "creator-b"), false);
  }
});

test("Featured Creator eligibility is fair when another Creator has over 96 newer products", async () => {
  const { db, shopify } = fakePublicDiscovery({ prolificAlpha: true });
  const result = await loadPublicCreatorContent(
    "shop.myshopify.com",
    shopify as unknown as PublicContentClient,
    db as unknown as PublicContentDb,
  );

  assert.deepEqual(result.featuredCreators.map((creator) => creator.id), ["creator-b", "creator-a"]);
});

test("public Creator Content suppresses missing, inactive, or non-buy-only Shopify products", async () => {
  const { db, shopify } = fakePublicDiscovery();
  const result = await loadPublicCreatorContent(
    "shop.myshopify.com",
    shopify as unknown as PublicContentClient,
    db as unknown as PublicContentDb,
  );

  assert.equal(result.products.some((product) => product.id === "creator-product-invalid"), false);
  assert.equal(result.products.every((product) => product.available), true);
});

test("public facets and Featured Creators require at least one Shopify-valid product", async () => {
  const { db, shopify } = fakePublicDiscovery({ invalidateBeta: true });
  const result = await loadPublicCreatorContent(
    "shop.myshopify.com",
    shopify as unknown as PublicContentClient,
    db as unknown as PublicContentDb,
  );

  assert.deepEqual(result.products.map((product) => product.creatorId), ["creator-a"]);
  assert.deepEqual(result.featuredCreators.map((creator) => creator.id), ["creator-a"]);
  assert.deepEqual(result.filters.creators.map((creator) => creator.id), ["creator-a"]);
  assert.deepEqual(result.categories, ["Art & Design", "Streetwear"]);
});

test("Creator Content app-proxy route is deterministic", () => {
  assert.deepEqual(parseProxyRoute("creator-content"), { kind: "creatorContent" });
});

test("Creator Content is added to theme navigation without duplicating merchant links", () => {
  const fallback = readFileSync(
    "theme-live-cart/snippets/customhouse-creator-content-menu-fallback.liquid",
    "utf8",
  );
  const desktopHeader = readFileSync(
    "theme-live-cart/blocks/_header-menu.liquid",
    "utf8",
  );
  const drawer = readFileSync(
    "theme-live-cart/snippets/header-drawer.liquid",
    "utf8",
  );
  const customHeader = readFileSync(
    "theme-live-cart/sections/header.liquid",
    "utf8",
  );
  const primaryNavigation = readFileSync(
    "theme-live-cart/snippets/customhouse-primary-navigation.liquid",
    "utf8",
  );

  assert.match(fallback, /where:\s*'url',\s*'\/apps\/customhouse\/creator-content'/);
  assert.match(fallback, /creator_content_absolute/);
  assert.match(fallback, /'\/apps\/customhouse\/creator-content\/'/);
  assert.match(fallback, /CREATOR CONTENT/);
  assert.match(desktopHeader, /customhouse-creator-content-menu-fallback[\s\S]*variant:\s*'mobile_bar'/);
  assert.match(desktopHeader, /customhouse-creator-content-menu-fallback[\s\S]*variant:\s*'desktop'/);
  assert.match(drawer, /customhouse-creator-content-menu-fallback[\s\S]*variant:\s*'drawer'/);
  assert.match(customHeader, /customhouse-primary-navigation'[\s\S]*variant:\s*'desktop'[\s\S]*links:\s*section\.settings\.customhouse_primary_menu\.links/);
  assert.match(customHeader, /customhouse-primary-navigation'[\s\S]*variant:\s*'mobile'[\s\S]*links:\s*section\.settings\.customhouse_primary_menu\.links/);
  assert.match(primaryNavigation, /for link in navigation_links/);
  assert.match(primaryNavigation, /linklists\['main-menu'\]\.links/);
  assert.match(primaryNavigation, /variant == 'mobile'/);
  assert.match(primaryNavigation, /request_path contains '\/apps\/customhouse\/creators\/'/);
  assert.match(customHeader, /gap:\s*clamp\(14px, 1\.8vw, 28px\)/);
  assert.match(customHeader, /font-size:\s*clamp\(14px, 1\.25vw, 19px\)/);
  assert.match(customHeader, /font-weight:\s*900/);
  assert.match(desktopHeader, /font-size:\s*min\(var\(--menu-top-level-font-size-desktop\), 13px\)/);
});

test("Creator Content pagination model clamps pages and keeps 12 products per page", () => {
  assert.deepEqual(creatorContentPaginationModel(0, 99), {
    page: 1,
    pageCount: 1,
    pageSize: 12,
    start: 0,
    end: 0,
  });
  assert.deepEqual(creatorContentPaginationModel(13, 2), {
    page: 2,
    pageCount: 2,
    pageSize: 12,
    start: 12,
    end: 13,
  });
  assert.equal(creatorContentPaginationModel(13, 99).page, 2);
  assert.equal(creatorContentPaginationModel(13, -2).page, 1);
  assert.equal(creatorContentPaginationModel(13, 1, 0.5).pageSize, 12);
});

test("Creator Content ORs main search with active filters", () => {
  assert.equal(
    creatorContentCombinedMatch({
      hasQuery: true,
      hasActiveFilters: true,
      searchMatch: true,
      filterMatch: false,
    }),
    true,
  );
  assert.equal(
    creatorContentCombinedMatch({
      hasQuery: true,
      hasActiveFilters: true,
      searchMatch: false,
      filterMatch: true,
    }),
    true,
  );
  assert.equal(
    creatorContentCombinedMatch({
      hasQuery: true,
      hasActiveFilters: true,
      searchMatch: false,
      filterMatch: false,
    }),
    false,
  );
  assert.equal(
    creatorContentCombinedMatch({
      hasQuery: true,
      hasActiveFilters: false,
      searchMatch: false,
      filterMatch: true,
    }),
    false,
  );
  assert.equal(
    creatorContentCombinedMatch({
      hasQuery: false,
      hasActiveFilters: true,
      searchMatch: true,
      filterMatch: false,
    }),
    false,
  );
});

test("Creator Content keeps the desktop filter sidebar visible with collapsed option groups", async () => {
  const { db, shopify } = fakePublicDiscovery();
  const data = await loadPublicCreatorContent(
    "shop.myshopify.com",
    shopify as unknown as PublicContentClient,
    db as unknown as PublicContentDb,
  );
  const response = creatorContentHtml({
    ...data,
  });
  const markup = await response.text();

  assert.match(
    markup,
    /data-creator-content-filter-open[^>]*aria-expanded="false"/,
  );
  assert.match(
    markup,
    /data-creator-content-filter-drawer[^>]*aria-hidden="true"[^>]*inert/,
  );
  assert.match(
    markup,
    /\.customhouse-creator-content__filter-open\{display:none/,
  );
  assert.match(
    markup,
    /\.customhouse-creator-content__results(?:,\.customhouse-creator-content__results\.is-filter-open)?\{display:grid;grid-template-columns:250px minmax\(0,1fr\)/,
  );
  assert.match(
    markup,
    /<details class="customhouse-creator-content__filter-group"[^>]*>\s*<summary><span data-creator-content-filter-title>Creator<\/span><\/summary>/,
  );
  assert.match(markup, /class="customhouse-creator-content__filter-options"/);
  assert.match(
    markup,
    /\.customhouse-creator-content__filter-group:not\(\[open\]\)>\.customhouse-creator-content__filter-options\{display:none\}/,
  );
  assert.doesNotMatch(
    markup,
    /<details class="customhouse-creator-content__filter-group(?: [^"]*)?" open>/,
  );
  assert.match(markup, /drawer\.removeAttribute\("aria-hidden"\)/);
  assert.match(markup, /drawer\.inert = false/);
});

test("Creator Content uses branded active filters and checkbox states", async () => {
  const { db, shopify } = fakePublicDiscovery();
  const data = await loadPublicCreatorContent(
    "shop.myshopify.com",
    shopify as unknown as PublicContentClient,
    db as unknown as PublicContentDb,
  );
  const response = creatorContentHtml({
    ...data,
  });
  const markup = await response.text();

  assert.match(
    markup,
    /\.customhouse-creator-content__active-filters\{[^}]*display:flex[^}]*flex-wrap:wrap/,
  );
  assert.match(
    markup,
    /\.customhouse-creator-content__active-filters button\{[^}]*display:inline-flex[^}]*min-height:36px[^}]*max-width:100%[^}]*border-radius:999px[^}]*background:linear-gradient\([^}]*var\(--cc-purple\)[^}]*white-space:normal[^}]*overflow-wrap:anywhere/,
  );
  assert.match(
    markup,
    /\.customhouse-creator-content__active-filters button::after\{[^}]*content:"×"[^}]*color:var\(--cc-lime\)/,
  );
  assert.match(
    markup,
    /\.customhouse-creator-content__active-filters button:hover\{[^}]*border-color:var\(--cc-lime\)/,
  );
  assert.match(
    markup,
    /\.customhouse-creator-content__active-filters button:focus-visible\{[^}]*outline:2px solid var\(--cc-lime\)/,
  );
  assert.match(
    markup,
    /\.customhouse-creator-content__filter-options>label,\.customhouse-creator-content__filter-option-list>label\{[^}]*min-height:36px/,
  );
  assert.match(
    markup,
    /\.customhouse-creator-content__filter-group input\[type=checkbox\]\{[^}]*appearance:none[^}]*border:1px solid #747682/,
  );
  assert.match(
    markup,
    /\.customhouse-creator-content__filter-group input\[type=checkbox\]:checked\{[^}]*border-color:var\(--cc-lime\)[^}]*background:var\(--cc-purple\)/,
  );
  assert.match(
    markup,
    /\.customhouse-creator-content__filter-group input\[type=checkbox\]:checked::after\{[^}]*border-left:2px solid var\(--cc-lime\)/,
  );
  assert.match(
    markup,
    /\.customhouse-creator-content__filter-options>label:hover,\.customhouse-creator-content__filter-option-list>label:hover\{[^}]*background:rgba\(135,44,255,\.1\)/,
  );
  assert.match(
    markup,
    /\.customhouse-creator-content__filter-options>label:focus-within,\.customhouse-creator-content__filter-option-list>label:focus-within\{[^}]*outline:2px solid var\(--cc-lime\)/,
  );
  assert.match(
    markup,
    /\.customhouse-creator-content__filter-group input\[type=checkbox\]:disabled\{[^}]*opacity:\.45/,
  );
  assert.match(
    markup,
    /@media\(prefers-reduced-motion:reduce\)\{\.customhouse-creator-content__active-filters button,\.customhouse-creator-content__filter-options>label,\.customhouse-creator-content__filter-option-list>label,\.customhouse-creator-content__filter-group input\[type=checkbox\]\{transition:none\}\}/,
  );
});

test("Creator Content keeps growing filter groups searchable and paginated", async () => {
  const { db, shopify } = fakePublicDiscovery();
  const data = await loadPublicCreatorContent(
    "shop.myshopify.com",
    shopify as unknown as PublicContentClient,
    db as unknown as PublicContentDb,
  );
  const response = creatorContentHtml({
    ...data,
  });
  const markup = await response.text();

  assert.match(markup, /data-creator-content-filter-search/);
  assert.match(markup, /aria-label="Sök bland alternativen för Creator"/);
  assert.match(markup, /aria-label="Sök bland alternativen för Tagg"/);
  assert.match(markup, /data-creator-content-filter-option-list/);
  assert.match(markup, /data-creator-content-filter-option/);
  assert.match(markup, /data-creator-content-filter-page-prev/);
  assert.match(markup, /data-creator-content-filter-page-next/);
  assert.match(markup, /data-creator-content-filter-page-status[^>]*aria-live="polite"/);
  assert.match(markup, /const filterOptionPageSize = 6/);
  assert.match(markup, /const syncFilterOptionGroup = \(group, resetPage = false\)/);
  assert.match(markup, /label\.dataset\.creatorContentFilterLabel/);
  assert.match(markup, /filterOptionQuery/);
  assert.match(markup, /data-creator-content-filter-no-results/);
  assert.match(markup, /targetGroup\.querySelector\("\[data-creator-content-filter-option-list\]"\)/);
});

test("Creator Content uses arrow controls instead of visible creator and pagination scrollbars", async () => {
  const { db, shopify } = fakePublicDiscovery();
  const data = await loadPublicCreatorContent(
    "shop.myshopify.com",
    shopify as unknown as PublicContentClient,
    db as unknown as PublicContentDb,
  );
  const response = creatorContentHtml({
    ...data,
  });
  const markup = await response.text();

  assert.match(markup, /data-creator-content-featured-prev/);
  assert.match(markup, /data-creator-content-featured-next/);
  assert.match(markup, /data-creator-content-featured-track/);
  assert.match(
    markup,
    /\.customhouse-creator-content__featured\{[^}]*scrollbar-width:none/,
  );
  assert.match(
    markup,
    /\.customhouse-creator-content__featured::-webkit-scrollbar\{display:none\}/,
  );
  assert.match(markup, /featuredTrack\.scrollBy\(\{/);
  assert.match(
    markup,
    /\.customhouse-creator-content__pagination>\[data-creator-content-page-prev\],\.customhouse-creator-content__pagination>\[data-creator-content-page-next\]\{display:inline-flex;align-items:center;justify-content:center;gap:7px;white-space:nowrap\}/,
  );
});

test("Creator Content renderer provides responsive real-data discovery without customization controls", async () => {
  const { db, shopify } = fakePublicDiscovery();
  const data = await loadPublicCreatorContent(
    "shop.myshopify.com",
    shopify as unknown as PublicContentClient,
    db as unknown as PublicContentDb,
  );
  const response = creatorContentHtml(
    {
      ...data,
    },
    { assetOrigin: "https://assets.example" },
  );
  const markup = await response.text();
  const pageMarkup = markup.match(/<main class="customhouse-creator-content-page"[\s\S]*?<\/main>/)?.[0] || "";

  assert.equal(response.status, 200);
  assert.match(markup, /class="customhouse-creator-content-page"/);
  assert.doesNotMatch(markup, /html,body\{/);
  assert.match(markup, /HEM[\s\S]*KOLLEKTIONER[\s\S]*CREATOR COMMUNITY/);
  assert.match(
    markup,
    /Utforska vårt creatorcommunity och hitta unika designs från Creators runt om i världen\./,
  );
  assert.match(markup, /MER ÄN BARA MERCH\./);
  assert.match(markup, /Kreativitet, passion och din personlighet\./);
  assert.match(
    markup,
    /src="https:\/\/assets\.example\/images\/customhouse-creator-community-hero\.png"/,
  );
  assert.match(markup, /width="1254" height="1254" loading="eager" fetchpriority="high"/);
  assert.match(
    markup,
    /\.customhouse-creator-content__hero\{[^}]*height:420px;[^}]*min-height:0;/,
  );
  assert.match(
    markup,
    /@media\(max-width:767px\)\{[^}]*\.customhouse-creator-content__hero\{display:block;height:auto;min-height:0\}/,
  );
  assert.match(markup, /data-creator-content-search/);
  assert.match(markup, /aria-label="Sök efter Creators, kollektioner, designs eller taggar"/);
  assert.match(markup, /data-creator-content-category="Streetwear"/);
  assert.match(markup, /name="tags" value="streetwear"/i);
  assert.match(markup, /data-tags="streetwear\|\|art &amp; design"/i);
  assert.match(markup, /params\.set\("tag", activeCategory\)/);
  assert.match(markup, /Streetwear/);
  assert.match(markup, /Utvalda Creators/);
  assert.match(markup, /href="\/apps\/customhouse\/creators\/beta-b1c2d\?locale=sv"/);
  assert.match(markup, /href="\/apps\/customhouse\/creators\/beta-b1c2d\/products\/creator-product-b\?locale=sv"/);
  assert.match(markup, />KÖP PRODUKT</);
  assert.match(markup, /data-creator-content-filter-drawer/);
  assert.match(markup, /data-creator-content-filter-drawer[^>]*aria-hidden="true"[^>]*inert/);
  assert.match(markup, /data-creator-content-filter-open[^>]*aria-expanded="false"/);
  assert.match(markup, /data-creator-content-sort/);
  assert.match(markup, /data-next-offset=/);
  assert.match(markup, /data-creator-content-pagination/);
  assert.match(markup, /data-creator-content-page-prev/);
  assert.match(markup, /data-creator-content-page-next/);
  assert.match(markup, /data-creator-content-page-status[^>]*aria-live="polite"/);
  assert.match(
    markup,
    /customhouse-creator-content__pagination-pages is-single-page/,
  );
  assert.match(
    markup,
    /paginationPages\.classList\.toggle\("is-single-page", model\.pageCount <= 1\)/,
  );
  assert.match(
    markup,
    /@media\(max-width:767px\)\{\.customhouse-creator-content__pagination\{grid-template-columns:44px minmax\(0,1fr\) 44px;[^}]*border-radius:14px/,
  );
  assert.match(
    markup,
    /\.customhouse-creator-content__pagination-pages\.is-single-page\{display:none\}/,
  );
  assert.match(
    markup,
    /\.customhouse-creator-content__pagination-status\{display:flex;grid-column:2;grid-row:1;[^}]*height:44px;[^}]*border-radius:11px/,
  );
  assert.match(
    markup,
    /\.customhouse-creator-content__pagination>\[data-creator-content-page-prev\],\.customhouse-creator-content__pagination>\[data-creator-content-page-next\]\{[^}]*width:44px;[^}]*font-size:0\}/,
  );
  assert.doesNotMatch(markup, /data-creator-content-load-more|>LOAD MORE</);
  assert.match(markup, /new DOMParser\(\)/);
  assert.match(markup, /fetch\(pageUrl\.toString\(\)/);
  assert.match(markup, /Pris: lägst till högst/);
  assert.match(markup, /@media\(max-width:1279px\)/);
  assert.match(markup, /@media\(max-width:767px\)/);
  assert.match(markup, /customhouse-creator-content__hero h1\{font-size:clamp\(44px,15vw,72px\)\}/);
  assert.match(markup, /setTimeout\(async \(\) =>/);
  assert.match(
    markup,
    /search\?\.addEventListener\("input", \(\) => \{[\s\S]*?applyFilters\(\);[\s\S]*?await ensureCompleteCatalog\(\);[\s\S]*?applyFilters\(\);[\s\S]*?\}, 180\);/,
  );
  assert.doesNotMatch(
    markup,
    /search\?\.addEventListener\("input", \(\) => \{[\s\S]*?await ensureCompleteCatalog\(\);[\s\S]*?restoreUrlState\(\);[\s\S]*?\}, 180\);/,
  );
  assert.match(markup, /ensureCompleteCatalog/);
  assert.match(markup, /sourcePriceGroup/);
  assert.match(markup, /minValue \? Number\(minValue\) : Number\.NaN/);
  assert.match(markup, /maxValue \? Number\(maxValue\) : Number\.NaN/);
  assert.match(markup, /matchMedia\("\(max-width:900px\)"\)/);
  assert.match(markup, /drawer\.inert = !open/);
  assert.match(markup, /event\.key === "Tab"/);
  assert.match(markup, /new URLSearchParams\(window\.location\.search\)/);
  assert.match(markup, /window\.history\.replaceState/);
  assert.match(markup, /window\.history\.pushState/);
  assert.match(markup, /window\.addEventListener\("popstate", \(\) => \{ void restoreCompleteUrlState\(\); \}\)/);
  assert.match(markup, /class="customhouse-creator-content-page" data-customhouse/);
  assert.doesNotMatch(markup, /<header\b[^>]*data-customhouse-shell/);
  assert.doesNotMatch(markup, /<footer\b[^>]*data-customhouse-shell/);
  for (const [, source] of markup.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
    assert.doesNotThrow(() => new Function(source));
  }
  assert.doesNotMatch(pageMarkup, />\s*Customize\s*</i);
  assert.doesNotMatch(pageMarkup, /PitchPrint|Follow Creator|Wishlist|favorite/i);
});

test("Creator Content renderer honors an explicitly selected English locale", async () => {
  const { db, shopify } = fakePublicDiscovery();
  const data = await loadPublicCreatorContent(
    "shop.myshopify.com",
    shopify as unknown as PublicContentClient,
    db as unknown as PublicContentDb,
  );
  const response = creatorContentHtml(data, { locale: "en" });
  const markup = await response.text();

  assert.match(markup, /<html lang="en">/);
  assert.match(
    markup,
    /Explore our Creator Community and discover unique designs from Creators around the world\./,
  );
  assert.match(markup, /aria-label="Search Creators, collections, designs or tags"/);
  assert.match(markup, />Featured Creators</);
  assert.match(markup, /href="\/apps\/customhouse\/creators\/beta-b1c2d\?locale=en"/);
  assert.match(markup, />VIEW PRODUCT</);
  assert.match(markup, /Price: low to high/);
  assert.doesNotMatch(markup, /Sök efter|Utvalda Creators|Pris: lägst till högst/);
});

test("Creator Content storefront handler loads the public service and reuses existing product routes", () => {
  const source = readFileSync("app/services/storefront-proxy.server.ts", "utf8");

  assert.match(source, /case "creatorContent":/);
  assert.match(source, /loadPublicCreatorContent\([\s\S]*?context\.shop,[\s\S]*?context\.client,[\s\S]*?undefined,[\s\S]*?\{ offset, includeFeatured: offset === 0 \},[\s\S]*?\)/);
  assert.match(source, /creatorContentHtml\(\{/);
  assert.match(source, /assetOrigin: requestUrl\.origin/);
  assert.match(source, /getCreatorProductStorefrontUrl/);
  assert.doesNotMatch(source, /creatorContent.*showApp\(/i);
});
