import assert from "node:assert/strict";
import test from "node:test";
import {
  creatorProductJsonLd,
  creatorProductLiquidSeo,
  creatorProductSeo,
  creatorProductStructuredData,
  SHOPIFY_CANONICAL_URL_TOKEN,
} from "../app/services/creator-product-seo.ts";

test("creator product SEO is unique, branded, and based on creator content", () => {
  assert.deepEqual(
    creatorProductSeo({
      title: "Midnight Mountain",
      description: "A hand-drawn mountain graphic for everyday wear.",
      creatorName: "Maya Studio",
      baseProductTitle: "Organic T-shirt",
    }),
    {
      title: "Midnight Mountain – Maya Studio | Custom House",
      description: "A hand-drawn mountain graphic for everyday wear.",
    },
  );
});

test("creator product SEO does not repeat the Custom House brand as creator", () => {
  assert.equal(
    creatorProductSeo({
      title: "I love snow - Beanie med patch",
      description: "Härlig beanie med broderade bergsmotiv.",
      creatorName: "Custom House",
      baseProductTitle: "Beanie med patch",
    }).title,
    "I love snow - Beanie med patch | Custom House",
  );
});

test("creator product SEO supplies a useful fallback and respects search limits", () => {
  const seo = creatorProductSeo({
    title: "A very long creator product title ".repeat(5),
    description: "",
    creatorName: "An exceptionally long creator studio name",
    baseProductTitle: "Premium heavyweight organic cotton sweatshirt",
  });

  assert.ok(seo.title.length <= 70);
  assert.ok(seo.description.length <= 160);
  assert.match(seo.title, /Custom House$/);
  assert.match(seo.description, /custom/i);
  assert.doesNotMatch(seo.description, /<[^>]+>/);
});

test("creator product SEO removes markup and normalizes whitespace", () => {
  const seo = creatorProductSeo({
    title: "  Graphic   Hoodie  ",
    description: "<p>Soft &amp; warm</p>\nfor winter.",
    creatorName: "  North   Studio  ",
    baseProductTitle: "Hoodie",
  });

  assert.equal(seo.title, "Graphic Hoodie – North Studio | Custom House");
  assert.equal(seo.description, "Soft & warm for winter.");
});

test("creator product SEO localizes missing-description fallbacks", () => {
  const input = {
    title: "Midnight Mountain",
    description: "",
    creatorName: "Maya Studio",
    baseProductTitle: "Hoodie",
  };

  assert.equal(
    creatorProductSeo(input, "sv").description,
    "Shoppa Hoodie med design av Maya Studio hos Custom House: Midnight Mountain. Tillverkas på beställning.",
  );
  assert.equal(
    creatorProductSeo(input, "en").description,
    "Shop this custom Hoodie designed by Maya Studio at Custom House: Midnight Mountain. Made to order.",
  );
});

test("Creator Product Liquid SEO safely quotes special characters", () => {
  const liquid = creatorProductLiquidSeo({
    title: 'North "Studio" {{ 7 | plus: 3 }}',
    description: "Creator's <limited> design",
  });

  assert.match(liquid, /assign customhouse_page_title = "North \\"Studio\\" \{\{/);
  assert.match(liquid, /capture page_title/);
  assert.match(liquid, /assign customhouse_page_description = "Creator's <limited> design"/);
  assert.match(liquid, /capture page_description/);
  assert.equal((liquid.match(/capture page_title/g) || []).length, 1);
  assert.equal((liquid.match(/capture page_description/g) || []).length, 1);
});

test("Creator Product structured data uses real offers, currency, availability, images, and SKU", () => {
  const data = creatorProductStructuredData({
    name: "Mountain <strong>Hoodie</strong>",
    description: "Warm &amp; made to order.",
    imageUrls: ["https://cdn.example.com/front.jpg", "javascript:alert(1)"],
    canonicalUrl: "https://customhouse.se/apps/customhouse/creators/maya/products/123",
    offers: [
      {
        price: "429.00",
        priceCurrency: "sek",
        availableForSale: true,
        sku: "MAYA-S",
      },
      {
        price: "449.00",
        priceCurrency: "SEK",
        availableForSale: false,
        sku: "MAYA-M",
      },
    ],
  });

  assert.equal(data?.["@type"], "Product");
  assert.equal(data?.name, "Mountain Hoodie");
  assert.deepEqual(data?.image, ["https://cdn.example.com/front.jpg"]);
  assert.deepEqual(
    data?.offers.map((offer) => ({
      type: offer["@type"],
      price: offer.price,
      currency: offer.priceCurrency,
      availability: offer.availability,
      sku: offer.sku,
    })),
    [
      {
        type: "Offer",
        price: "429.00",
        currency: "SEK",
        availability: "https://schema.org/InStock",
        sku: "MAYA-S",
      },
      {
        type: "Offer",
        price: "449.00",
        currency: "SEK",
        availability: "https://schema.org/OutOfStock",
        sku: "MAYA-M",
      },
    ],
  );
});

test("Creator Product JSON-LD is HTML-safe and resolves its canonical URL through Shopify Liquid", () => {
  const jsonLd = creatorProductJsonLd({
    name: "</script><script>alert(1)</script>",
    description: "Safe & useful",
    imageUrls: ["https://cdn.example.com/front.jpg"],
    canonicalUrl: SHOPIFY_CANONICAL_URL_TOKEN,
    offers: [{
      price: "429.00",
      priceCurrency: "SEK",
      availableForSale: true,
    }],
  });

  assert.match(jsonLd, /\{\{ canonical_url \| json \}\}/);
  assert.doesNotMatch(jsonLd, /<\/script>/i);
  assert.match(jsonLd, /\\u0026/);
  assert.equal((jsonLd.match(/"@type":"Product"/g) || []).length, 1);
});
