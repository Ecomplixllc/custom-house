const SEO_TITLE_LIMIT = 70;
const SEO_DESCRIPTION_LIMIT = 160;
const BRAND_SUFFIX = " | Custom House";

export const SHOPIFY_CANONICAL_URL_TOKEN =
  "__CUSTOMHOUSE_SHOPIFY_CANONICAL_URL__";

export type CreatorProductSeoLocale = "sv" | "en";

type CreatorProductSeoInput = {
  title: string;
  description?: string | null;
  creatorName?: string | null;
  baseProductTitle?: string | null;
};

export type CreatorProductSeo = {
  title: string;
  description: string;
};

export type CreatorProductOfferInput = {
  price: string;
  priceCurrency: string;
  availableForSale: boolean;
  sku?: string | null;
};

type CreatorProductStructuredDataInput = {
  name: string;
  description: string;
  imageUrls: string[];
  canonicalUrl: string;
  offers: CreatorProductOfferInput[];
};

function decodeHtmlEntities(value: string) {
  const named: Record<string, string> = {
    amp: "&",
    apos: "'",
    gt: ">",
    lt: "<",
    nbsp: " ",
    quot: '"',
  };
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_match, code: string) =>
      String.fromCodePoint(Number.parseInt(code, 16)),
    )
    .replace(/&#(\d+);/g, (_match, code: string) =>
      String.fromCodePoint(Number.parseInt(code, 10)),
    )
    .replace(
      /&([a-z]+);/gi,
      (match, name: string) => named[name.toLowerCase()] ?? match,
    );
}

export function plainSeoText(value: string | null | undefined) {
  return decodeHtmlEntities(String(value || "").replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function truncate(value: string, limit: number) {
  if (value.length <= limit) return value;
  const shortened = value.slice(0, Math.max(1, limit - 1)).trimEnd();
  return `${shortened}…`;
}

function brandedTitle(title: string, creatorName: string) {
  const attributed = creatorName && creatorName.toLowerCase() !== "custom house"
    ? `${title} – ${creatorName}`
    : title;
  const available = SEO_TITLE_LIMIT - BRAND_SUFFIX.length;
  return `${truncate(attributed, available)}${BRAND_SUFFIX}`;
}

export function creatorProductSeo(
  input: CreatorProductSeoInput,
  locale: CreatorProductSeoLocale = "sv",
): CreatorProductSeo {
  const title = plainSeoText(input.title) ||
    (locale === "en" ? "Creator product" : "Creatorprodukt");
  const creatorName = plainSeoText(input.creatorName);
  const baseProductTitle = plainSeoText(input.baseProductTitle) ||
    (locale === "en" ? "product" : "produkt");
  const description = plainSeoText(input.description);
  const fallback = locale === "en"
    ? creatorName
      ? `Shop this custom ${baseProductTitle} designed by ${creatorName} at Custom House: ${title}. Made to order.`
      : `Shop this custom ${baseProductTitle} from Custom House: ${title}. Made to order.`
    : creatorName
      ? `Shoppa ${baseProductTitle} med design av ${creatorName} hos Custom House: ${title}. Tillverkas på beställning.`
      : `Shoppa ${baseProductTitle} hos Custom House: ${title}. Tillverkas på beställning.`;

  return {
    title: brandedTitle(title, creatorName),
    description: truncate(description || fallback, SEO_DESCRIPTION_LIMIT),
  };
}

function liquidString(value: string) {
  return `"${value
    .replaceAll("\\", "\\\\")
    .replaceAll('"', '\\"')
    .replace(/[\r\n]+/g, " ")}"`;
}

export function creatorProductLiquidSeo(seo: CreatorProductSeo) {
  return [
    `{%- assign customhouse_page_title = ${liquidString(seo.title)} -%}`,
    "{%- capture page_title -%}{{ customhouse_page_title }}{%- endcapture -%}",
    `{%- assign customhouse_page_description = ${liquidString(seo.description)} -%}`,
    "{%- capture page_description -%}{{ customhouse_page_description }}{%- endcapture -%}",
  ].join("\n");
}

function publicHttpUrl(value: string) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

function normalizedPrice(value: string) {
  const price = String(value || "").trim();
  return /^\d+(?:\.\d{1,2})?$/.test(price) ? price : null;
}

export function creatorProductStructuredData(
  input: CreatorProductStructuredDataInput,
) {
  const name = plainSeoText(input.name);
  const description = plainSeoText(input.description);
  const canonicalUrl = input.canonicalUrl === SHOPIFY_CANONICAL_URL_TOKEN
    ? input.canonicalUrl
    : publicHttpUrl(input.canonicalUrl);
  if (!name || !description || !canonicalUrl) return null;

  const image = [...new Set(input.imageUrls
    .map((value) => publicHttpUrl(value))
    .filter((value): value is string => Boolean(value))
  )];
  const offers = input.offers.flatMap((offer) => {
    const price = normalizedPrice(offer.price);
    const priceCurrency = String(offer.priceCurrency || "").trim().toUpperCase();
    if (!price || !/^[A-Z]{3}$/.test(priceCurrency)) return [];
    const sku = plainSeoText(offer.sku);
    return [{
      "@type": "Offer",
      url: canonicalUrl,
      price,
      priceCurrency,
      availability: offer.availableForSale
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      ...(sku ? { sku } : {}),
    }];
  });
  if (!offers.length) return null;

  const uniqueSkus = [...new Set(offers
    .map((offer) => offer.sku)
    .filter((value): value is string => Boolean(value))
  )];
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    ...(image.length ? { image } : {}),
    url: canonicalUrl,
    ...(uniqueSkus.length === 1 ? { sku: uniqueSkus[0] } : {}),
    offers,
  };
}

function jsonForHtml(value: unknown) {
  return JSON.stringify(value)
    .replaceAll("&", "\\u0026")
    .replaceAll("<", "\\u003c")
    .replaceAll(">", "\\u003e")
    .replaceAll("\u2028", "\\u2028")
    .replaceAll("\u2029", "\\u2029");
}

export function creatorProductJsonLd(
  input: CreatorProductStructuredDataInput,
) {
  const data = creatorProductStructuredData(input);
  if (!data) return "";
  return jsonForHtml(data).replaceAll(
    JSON.stringify(SHOPIFY_CANONICAL_URL_TOKEN),
    "{{ canonical_url | json }}",
  );
}
