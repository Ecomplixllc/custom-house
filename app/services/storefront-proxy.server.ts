import db from "../db.server.ts";
import { DomainError } from "./domain.ts";
import {
  creatorProductSetupFromRecord,
  prepareCreatorProductCart,
  publicCreatorCollection,
  publicCreatorProductDetail,
  getPublishedCreatorProduct,
  listPublishedCreatorProductsForHandle,
} from "./creator-products.server.ts";
import type { ShopifyGraphqlClient } from "./shopify-graphql.server.ts";
import {
  getCreatorCollectionStorefrontUrl,
  getCreatorProductStorefrontUrl,
} from "./creator-storefront-urls.ts";
import { formatMinorMoney } from "./money.ts";
import { listPublicCreatorDirectory } from "./creator-discovery.server.ts";
import { loadPublicCreatorContent } from "./creator-content.server.ts";
import {
  creatorProductJsonLd,
  creatorProductLiquidSeo,
  creatorProductSeo,
  SHOPIFY_CANONICAL_URL_TOKEN,
  type CreatorProductSeo,
} from "./creator-product-seo.ts";
import {
  DEFAULT_CREATOR_TERMS_BODY,
  DEFAULT_CREATOR_TERMS_TITLE,
} from "./creator-terms.ts";
import { localeFromRequest, type AppLocale } from "./localization.ts";

const SAFE_HEADERS = {
  "Cache-Control": "no-store",
  "Content-Type": "application/json; charset=utf-8",
  "Referrer-Policy": "same-origin",
  "X-Content-Type-Options": "nosniff",
} as const;

export type VerifiedProxyContext = {
  shop: string;
  customerId: string | null;
  client?: ShopifyGraphqlClient;
  liquid?: LiquidResponseFunction;
};

type LiquidResponseFunction = (
  body: string,
  initAndOptions?: number | (ResponseInit & { layout?: boolean }),
) => Response;

export type ProxyAuthenticator = (
  request: Request,
) => Promise<VerifiedProxyContext>;

type ProxyRoute =
  | { kind: "base" }
  | { kind: "creatorTerms" }
  | { kind: "creatorContent" }
  | { kind: "creators" }
  | { kind: "creator"; creatorHandle: string }
  | { kind: "creatorProduct"; creatorHandle: string; creatorProductId: string }
  | { kind: "creatorProductCart"; creatorHandle: string; creatorProductId: string }
  | { kind: "design"; designSlug: string }
  | { kind: "designCart"; designId: string }
  | { kind: "notFound" };

function success(data: Record<string, unknown>, status = 200): Response {
  return Response.json(
    { ok: true, success: true, ...data },
    { status, headers: SAFE_HEADERS },
  );
}

function failure(code: string, message: string, status: number): Response {
  return Response.json(
    { ok: false, success: false, error: { code, message } },
    { status, headers: SAFE_HEADERS },
  );
}

function localizedProxyMessage(
  locale: AppLocale,
  code: string,
  fallback: string,
) {
  if (locale === "en") return fallback;
  const messages: Record<string, string> = {
    METHOD_NOT_ALLOWED: "Den här begäran stöds inte.",
    MISSING_PROXY_SIGNATURE: "Begäran från butiken kunde inte verifieras.",
    INVALID_PROXY_SIGNATURE: "Begäran från butiken kunde inte verifieras.",
    PROXY_AUTHENTICATION_UNAVAILABLE: "Begäran från butiken kunde inte verifieras just nu.",
    SHOP_NOT_INSTALLED: "Marketplace-appen är inte tillgänglig just nu.",
    UNSUPPORTED_MEDIA_TYPE: "Skicka begäran som JSON.",
    INVALID_JSON: "Begäran innehåller inte giltig JSON.",
    DESIGN_CART_NOT_READY: "Det går inte att köpa den här Creator-designen ännu.",
    PROXY_ROUTE_NOT_FOUND: "Sidan kunde inte hittas.",
    INTERNAL_ERROR: "Begäran kunde inte slutföras. Försök igen.",
  };
  return messages[code] || fallback;
}

function html(body: string, status = 200): Response {
  return new Response(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": "text/html; charset=utf-8",
      "Referrer-Policy": "same-origin",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

const DOCUMENT_BODY_PATTERN = /<body\b[^>]*>([\s\S]*?)<\/body>/i;
const DOCUMENT_HEAD_PATTERN = /<head\b[^>]*>([\s\S]*?)<\/head>/i;
const THEME_SAFE_HEAD_ASSET_PATTERN =
  /<style\b[^>]*>[\s\S]*?<\/style>|<link\b(?=[^>]*\brel=["']stylesheet["'])[^>]*>/gi;
const LEGACY_SHELL_STYLE_RULE_PATTERN =
  /[^{}]*(?:\.customhouse-header|\.customhouse-mobile-drawer|\.customhouse-global-footer|#FooterStrip-customhouse-app|\.footer-strip__)[^{}]*\{[^{}]*\}/gi;
const STOREFRONT_THEME_BRIDGE_STYLE = `<style data-customhouse-theme-bridge>
  html:has([data-customhouse]),
  body:has([data-customhouse]),
  body:has([data-customhouse]) .page-wrapper,
  body:has([data-customhouse]) #MainContent {
    background: #030303;
  }
</style>`;

export function storefrontThemeContent(document: string) {
  const head = document.match(DOCUMENT_HEAD_PATTERN)?.[1] || "";
  const body = document.match(DOCUMENT_BODY_PATTERN)?.[1] || document;
  const headAssets = (head.match(THEME_SAFE_HEAD_ASSET_PATTERN)?.join("\n") || "")
    .replace(LEGACY_SHELL_STYLE_RULE_PATTERN, "");
  const content = body
    .replace(/<main\b/i, "<div")
    .replace(/<\/main>/i, "</div>")
    .trim();
  return `${STOREFRONT_THEME_BRIDGE_STYLE}\n${headAssets}\n${content}`.trim();
}

export async function storefrontThemeResponse(
  response: Response,
  context: VerifiedProxyContext,
  options?: { seo?: CreatorProductSeo },
) {
  if (!context.liquid) return response;
  const themeContent = storefrontThemeContent(await response.text());
  const content = options?.seo
    ? [
        "{% capture content_for_layout %}",
        creatorProductLiquidSeo(options.seo),
        themeContent,
        "{% endcapture %}",
      ].join("\n")
    : themeContent;
  return context.liquid(content, {
    status: response.status,
    headers: {
      "Cache-Control": "no-store",
      "Referrer-Policy": "same-origin",
      "X-Content-Type-Options": "nosniff",
    },
    layout: true,
  });
}

function wantsJson(request: Request) {
  const url = new URL(request.url);
  return (
    url.searchParams.get("format") === "json" ||
    (request.headers.get("accept") || "").includes("application/json")
  );
}

function escapeHtml(value: unknown) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatMoney(amount: string, currencyCode: string) {
  const value = Number(amount);
  const minor = BigInt(Math.round((Number.isFinite(value) ? value : 0) * 100));
  return formatMinorMoney(minor, currencyCode);
}

function formatMinorAmount(amountMinor: bigint, currencyCode: string) {
  return formatMinorMoney(amountMinor, currencyCode);
}

function decimalAmountWithMinorSurcharge(amount: string, surchargeMinor: bigint) {
  const value = Number(amount);
  const baseMinor = BigInt(Math.round((Number.isFinite(value) ? value : 0) * 100));
  const totalMinor = baseMinor + surchargeMinor;
  const major = totalMinor / 100n;
  const minor = (totalMinor % 100n).toString().padStart(2, "0");
  return `${major}.${minor}`;
}

function methodLabel(method: string, locale: AppLocale = "sv") {
  if (method === "EMBROIDERY") return locale === "en" ? "Embroidery" : "Brodyr";
  if (method === "DTF") return locale === "en" ? "DTF printing" : "DTF-tryck";
  if (method === "DTG") return locale === "en" ? "DTG printing" : "DTG-tryck";
  return method;
}

function storefrontCopy(locale: AppLocale) {
  return locale === "en"
    ? {
        viewProduct: "View Product",
        noProducts: "No published products yet",
        collectionPreparing: "This creator collection is getting ready.",
        collectionSummary: "Collection summary",
        product: "Product",
        products: "Products",
        creator: "Creator",
        shareCollection: "Share my collection",
        copyLink: "Copy link",
        oneSize: "One size",
        size: "Size",
        sizeOptions: "Size options",
        color: "Color",
        printingMethod: "Printing method",
        designedPlacements: "Designed placements",
        unavailable: "Unavailable",
        quantity: "Quantity",
        decreaseQuantity: "Decrease quantity",
        increaseQuantity: "Increase quantity",
        addToCart: "Add to Cart",
        lockedArtwork: "Creator artwork is locked for purchase.",
        madeToOrder: "This customized Creator product is made to order and cannot be returned.",
        nonReturn: "I understand that this is a customized / made-to-order product and cannot be returned.",
        acceptTermsStart: "I accept the",
        terms: "Terms & Conditions",
        moreFrom: "More from",
        previousProducts: "Previous creator products",
        nextProducts: "Next creator products",
        productionTime: "Production Time",
        productionTimeValue: "3-5 Business Days",
        shippingTime: "Shipping Time",
        shippingTimeValue: "3-7 Business Days",
        madeToOrderTitle: "Made to Order",
        madeToOrderValue: "Customized creator item",
        orderPromises: "Order promises",
        verifiedCreator: "Verified creator",
        by: "by",
        preparing: "Preparing design...",
        adding: "Adding to cart...",
        added: "Added to cart",
        selectOption: "Please select an available option.",
        optionUnavailable: "This option is currently unavailable.",
        designUnavailable: "This design is temporarily unavailable.",
        connectionProblem: "Connection problem. Please try again.",
        itemUnavailable: "This item is temporarily unavailable.",
        creatorSocialLinks: "Creator social links",
        collectionFeatures: "Collection features",
        premiumQuality: "Premium quality",
        premiumQualityText: "Creator-made products",
        worldwideShipping: "Worldwide shipping",
        worldwideShippingText: "Fast and reliable delivery",
        creatorCollection: "Creator collection",
        creatorCollectionText: "Unique designs by Creators",
        customMade: "Custom made",
        customMadeText: "Designed by the Creator",
        collectionControls: "Collection controls",
        price: "Price",
        allPrices: "All prices",
        filter: "Filters",
        productType: "Product type",
        allProducts: "All products",
        clearFilters: "Clear all",
        priceLowHigh: "Price: Low to high",
        priceHighLow: "Price: High to low",
        noMatchingProducts: "No products match this filter.",
        mostRelevant: "Most relevant",
        instagramCopy: "for Instagram",
        shareFallback: "Shop this CustomHouse Creator collection.",
        linkCopied: "Link copied",
        copyManually: "Copy the collection link manually.",
        shareTitle: "CustomHouse Creator Collection",
      }
    : {
        viewProduct: "Spana in",
        noProducts: "Inga publicerade produkter ännu",
        collectionPreparing: "Den här Creator-kollektionen förbereds.",
        collectionSummary: "Sammanfattning av kollektionen",
        product: "Produkt",
        products: "Produkter",
        creator: "Creator",
        shareCollection: "Dela min kollektion",
        copyLink: "Kopiera länk",
        oneSize: "En storlek",
        size: "Storlek",
        sizeOptions: "Storleksalternativ",
        color: "Färg",
        printingMethod: "Tryckmetod",
        designedPlacements: "Designplaceringar",
        unavailable: "Inte tillgänglig",
        quantity: "Antal",
        decreaseQuantity: "Minska antal",
        increaseQuantity: "Öka antal",
        addToCart: "Lägg i varukorgen",
        lockedArtwork: "Creator-designen är låst och redo att köpas.",
        madeToOrder: "Den här anpassade Creator-produkten tillverkas på beställning och kan inte returneras.",
        nonReturn: "Jag förstår att detta är en anpassad produkt som tillverkas på beställning och inte kan returneras.",
        acceptTermsStart: "Jag godkänner",
        terms: "villkoren",
        moreFrom: "Mer från",
        previousProducts: "Föregående Creator-produkter",
        nextProducts: "Nästa Creator-produkter",
        productionTime: "Produktionstid",
        productionTimeValue: "3–5 arbetsdagar",
        shippingTime: "Leveranstid",
        shippingTimeValue: "3–7 arbetsdagar",
        madeToOrderTitle: "Tillverkas på beställning",
        madeToOrderValue: "Anpassad Creator-produkt",
        orderPromises: "Beställningsinformation",
        verifiedCreator: "Verifierad Creator",
        by: "av",
        preparing: "Förbereder designen...",
        adding: "Lägger i varukorgen...",
        added: "Tillagd i varukorgen",
        selectOption: "Välj ett tillgängligt alternativ.",
        optionUnavailable: "Det här alternativet är inte tillgängligt just nu.",
        designUnavailable: "Designen är tillfälligt otillgänglig.",
        connectionProblem: "Anslutningsproblem. Försök igen.",
        itemUnavailable: "Produkten är tillfälligt otillgänglig.",
        creatorSocialLinks: "Länkar till Creator-profiler",
        collectionFeatures: "Fördelar med kollektionen",
        premiumQuality: "Premiumkvalitet",
        premiumQualityText: "Utvalda produkter med högkvalitativa tryck.",
        worldwideShipping: "Säkra leveranser",
        worldwideShippingText: "Snabb och pålitlig leverans",
        creatorCollection: "Creator-kollektion",
        creatorCollectionText: "Unika designer av Creators",
        customMade: "Specialtillverkad",
        customMadeText: "För dig, 100%du.",
        collectionControls: "Kontroller för kollektionen",
        price: "Pris",
        allPrices: "Alla priser",
        filter: "Filter",
        productType: "Produkttyp",
        allProducts: "Alla produkter",
        clearFilters: "Rensa alla",
        priceLowHigh: "Pris: Lågt till högt",
        priceHighLow: "Pris: Högt till lågt",
        noMatchingProducts: "Inga produkter matchar det här filtret.",
        mostRelevant: "Mest relevant",
        instagramCopy: "för Instagram",
        shareFallback: "Upptäck denna CustomHouse Creator-kollektion.",
        linkCopied: "Länken har kopierats",
        copyManually: "Kopiera länken till kollektionen manuellt.",
        shareTitle: "CustomHouse Creator-kollektion",
      };
}

function creatorContentCopy(locale: AppLocale) {
  return locale === "en"
    ? {
        all: "All",
        viewCreator: "View Creator",
        featuredEmpty: "Featured Creators will appear here when selected by Custom House.",
        searchWithin: "Search",
        searchOptions: "Search options for",
        noMatchingOptions: "No matching options.",
        previousOptions: "Previous options for",
        nextOptions: "Next options for",
        productType: "Product type",
        tag: "Tag",
        size: "Size",
        color: "Color",
        availability: "Availability",
        inStock: "In stock",
        soldOut: "Sold out",
        price: "Price",
        min: "Min",
        max: "Max",
        buyProduct: "View product",
        breadcrumbs: "Breadcrumbs",
        home: "Home",
        collections: "Collections",
        fromCommunity: "FROM OUR COMMUNITY",
        heroDescription: "Explore our Creator Community and discover unique designs from Creators around the world.",
        benefits: "Creator Community benefits",
        moreThanMerch: "MORE THAN MERCH.",
        moreThanMerchText: "Creativity, passion and your personality.",
        discoverCreators: "DISCOVER CREATORS",
        discoverCreatorsText: "Explore Creators and new designs",
        limitedDrops: "LIMITED DROPS",
        limitedDropsText: "Unique releases and collaborations",
        fastShipping: "FAST SHIPPING",
        fastShippingText: "Full tracking for your package.",
        searchProducts: "Search Creators, collections, designs or tags",
        interests: "Creator interests",
        discoverCommunity: "DISCOVER OUR COMMUNITY",
        featuredCreators: "Featured Creators",
        previousFeatured: "Previous featured Creators",
        nextFeatured: "Next featured Creators",
        filter: "FILTER",
        products: "PRODUCTS",
        sortProducts: "Sort products",
        newest: "Newest",
        priceLowHigh: "Price: low to high",
        priceHighLow: "Price: high to low",
        productFilters: "Product filters",
        clearAll: "CLEAR ALL",
        closeFilters: "Close filters",
        noProducts: "No published Creator products match these filters.",
        productPages: "Product pages",
        previous: "PREVIOUS",
        next: "NEXT",
        page: "PAGE",
        of: "OF",
        incompleteCatalog: "INCOMPLETE CATALOG",
        loadingProducts: "LOADING PRODUCTS…",
        moreUnavailable: "MORE PRODUCTS ARE UNAVAILABLE",
      }
    : {
        all: "Alla",
        viewCreator: "Visa Creator",
        featuredEmpty: "Utvalda Creators visas här när de markeras av Custom House.",
        searchWithin: "Sök bland",
        searchOptions: "Sök bland alternativen för",
        noMatchingOptions: "Inga matchande alternativ.",
        previousOptions: "Föregående alternativ för",
        nextOptions: "Nästa alternativ för",
        productType: "Produkttyp",
        tag: "Tagg",
        size: "Storlek",
        color: "Färg",
        availability: "Tillgänglighet",
        inStock: "I lager",
        soldOut: "Slutsåld",
        price: "Pris",
        min: "Min",
        max: "Max",
        buyProduct: "KÖP PRODUKT",
        breadcrumbs: "Brödsmulor",
        home: "Hem",
        collections: "Kollektioner",
        fromCommunity: "FRÅN VÅRT COMMUNITY",
        heroDescription: "Utforska vårt creatorcommunity och hitta unika designs från Creators runt om i världen.",
        benefits: "Fördelar med Creator Community",
        moreThanMerch: "MER ÄN BARA MERCH.",
        moreThanMerchText: "Kreativitet, passion och din personlighet.",
        discoverCreators: "UPPTÄCK CREATORS",
        discoverCreatorsText: "Utforska Creators och nya designs",
        limitedDrops: "BEGRÄNSADE DROPS",
        limitedDropsText: "Unika releaser och samarbeten",
        fastShipping: "SNABBA LEVERANSER",
        fastShippingText: "Full spårbarhet på ditt paket.",
        searchProducts: "Sök efter Creators, kollektioner, designs eller taggar",
        interests: "Creator-intressen",
        discoverCommunity: "UPPTÄCK VÅRT COMMUNITY",
        featuredCreators: "Utvalda Creators",
        previousFeatured: "Föregående utvalda Creators",
        nextFeatured: "Nästa utvalda Creators",
        filter: "FILTER",
        products: "PRODUKTER",
        sortProducts: "Sortera produkter",
        newest: "Nyast",
        priceLowHigh: "Pris: lägst till högst",
        priceHighLow: "Pris: högst till lägst",
        productFilters: "Produktfilter",
        clearAll: "RENSA ALLA",
        closeFilters: "Stäng filter",
        noProducts: "Inga publicerade Creator-produkter matchar dessa filter.",
        productPages: "Produktsidor",
        previous: "FÖREGÅENDE",
        next: "NÄSTA",
        page: "SIDA",
        of: "AV",
        incompleteCatalog: "OFULLSTÄNDIG KATALOG",
        loadingProducts: "LADDAR PRODUKTER…",
        moreUnavailable: "FLER PRODUKTER ÄR INTE TILLGÄNGLIGA",
      };
}

function jsonAttr(value: unknown) {
  return escapeHtml(JSON.stringify(value));
}

function scriptJson(value: unknown) {
  return JSON.stringify(value)
    .replaceAll("<", "\\u003c")
    .replaceAll(">", "\\u003e")
    .replaceAll("&", "\\u0026")
    .replaceAll("\u2028", "\\u2028")
    .replaceAll("\u2029", "\\u2029");
}

function urlWithLocale(value: string, locale: AppLocale) {
  if (!value || value === "#") return value;
  const url = new URL(value, "https://customhouse.local");
  url.searchParams.set("locale", locale);
  return value.startsWith("http")
    ? url.toString()
    : `${url.pathname}${url.search}${url.hash}`;
}

export function collectionShareTargets(
  collectionUrl: string,
  shareText = "Shop this CustomHouse creator collection.",
) {
  const url = String(collectionUrl || "").trim();
  const text = String(shareText || "Shop this CustomHouse creator collection.").trim();
  return {
    facebook: `https://www.facebook.com/sharer/sharer.php?${new URLSearchParams({ u: url }).toString()}`,
    x: `https://twitter.com/intent/tweet?${new URLSearchParams({ url, text }).toString()}`,
    whatsapp: `https://wa.me/?${new URLSearchParams({ text: `${text} ${url}` }).toString()}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?${new URLSearchParams({ url }).toString()}`,
  };
}

function swatchColor(value: string) {
  const key = value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const colors: Record<string, string> = {
    black: "#050505",
    white: "#f4f4f5",
    gray: "#6f6f6f",
    grey: "#6f6f6f",
    navy: "#12243d",
    green: "#156044",
    blue: "#2457d6",
    beige: "#c9b99a",
    purple: "#8a2cff",
    red: "#dd201c",
    pink: "#e66da3",
    orange: "#e37822",
    yellow: "#f2cf28",
    brown: "#69452c",
  };
  return colors[key] || "#555555";
}

function productPreviewImages(input: {
  previewUrl: string | null;
  previewUrls?: string | null;
}) {
  const images = new Set<string>();
  if (input.previewUrl?.startsWith("https://")) images.add(input.previewUrl);
  try {
    const parsed = JSON.parse(input.previewUrls || "[]");
    if (Array.isArray(parsed)) {
      for (const item of parsed) {
        if (typeof item === "string" && item.startsWith("https://")) {
          images.add(item);
        }
      }
    }
  } catch {
    // Ignore malformed preview history; previewUrl remains the safe fallback.
  }
  return [...images];
}

function publicImageUrl(value: string | null | undefined) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

type PublicSocialPlatform =
  | "instagram"
  | "facebook"
  | "tiktok"
  | "youtube"
  | "x"
  | "website";

type PublicCreatorSocialLink = {
  platform: PublicSocialPlatform;
  label: string;
  url: string;
  icon: string;
};

const SOCIAL_PLATFORM_META: Record<
  PublicSocialPlatform,
  { label: string; icon: string }
> = {
  instagram: { label: "Instagram", icon: "photo_camera" },
  facebook: { label: "Facebook", icon: "groups" },
  tiktok: { label: "TikTok", icon: "music_note" },
  youtube: { label: "YouTube", icon: "smart_display" },
  x: { label: "X", icon: "alternate_email" },
  website: { label: "Website", icon: "link" },
};

function publicLinkUrl(value: unknown) {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" || url.protocol === "http:"
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

function parseSocialLinksJson(value: unknown) {
  if (typeof value !== "string" || !value.trim()) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
  } catch {
    return value
      .split(/[\s,\r\n]+/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
}

function socialPlatformForUrl(
  url: string,
  fallback?: string | null,
): PublicSocialPlatform {
  const platform = String(fallback || "").toLowerCase();
  const host = new URL(url).hostname.toLowerCase().replace(/^www\./, "");
  if (host.includes("instagram.com") || platform.includes("instagram")) return "instagram";
  if (host.includes("facebook.com") || host.includes("fb.com") || platform.includes("facebook")) return "facebook";
  if (host.includes("tiktok.com") || platform.includes("tiktok")) return "tiktok";
  if (host.includes("youtube.com") || host.includes("youtu.be") || platform.includes("youtube")) return "youtube";
  if (host === "x.com" || host.includes("twitter.com") || platform === "x" || platform.includes("twitter")) return "x";
  return "website";
}

export function publicCreatorSocialLinks(creator: {
  portfolioUrl?: string | null;
  socialLinksJson?: string | null;
  primaryPlatform?: string | null;
  primaryProfileUrl?: string | null;
}) {
  const candidates = [
    {
      value: creator.primaryProfileUrl,
      platform: creator.primaryPlatform,
    },
    ...parseSocialLinksJson(creator.socialLinksJson).map((value) => ({
      value,
      platform: null,
    })),
    {
      value: creator.portfolioUrl,
      platform: "website",
    },
  ];
  const seenUrls = new Set<string>();
  const seenPlatforms = new Set<PublicSocialPlatform>();
  const links: PublicCreatorSocialLink[] = [];
  for (const candidate of candidates) {
    const url = publicLinkUrl(candidate.value);
    if (!url || seenUrls.has(url)) continue;
    const platform = socialPlatformForUrl(url, candidate.platform);
    if (seenPlatforms.has(platform)) continue;
    const meta = SOCIAL_PLATFORM_META[platform];
    seenUrls.add(url);
    seenPlatforms.add(platform);
    links.push({ platform, label: meta.label, icon: meta.icon, url });
  }
  return links;
}

function cssString(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\r\n]/g, "");
}

function heroBackgroundAttr(imageUrl: string | null) {
  if (!imageUrl) return "";
  const style = `background-image: linear-gradient(90deg, rgba(0,0,0,.82) 0%, rgba(0,0,0,.62) 45%, rgba(0,0,0,.30) 100%), url("${cssString(imageUrl)}");`;
  return ` style="${escapeHtml(style)}"`;
}

function socialLinksHtml(
  creator: Parameters<typeof publicCreatorSocialLinks>[0],
  ariaLabel = "Creator social links",
) {
  const links = publicCreatorSocialLinks(creator);
  if (!links.length) return "";
  return `<nav class="customhouse-public-socials" aria-label="${escapeHtml(ariaLabel)}">
    ${links
      .map(
        (link) =>
          `<a class="customhouse-public-social" data-social-platform="${escapeHtml(link.platform)}" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(link.label)}">
            <span class="material-symbols-outlined" aria-hidden="true">${escapeHtml(link.icon)}</span>
          </a>`,
      )
      .join("")}
  </nav>`;
}

function publicSocialLinksRecord(
  creator: Parameters<typeof publicCreatorSocialLinks>[0],
) {
  return Object.fromEntries(
    publicCreatorSocialLinks(creator).map((link) => [link.platform, link.url]),
  );
}

function publicCss() {
  return `<style>
    [data-customhouse]{--ch-primary:#8a2cff;--ch-primary-2:#5b22e8;--ch-service:#c8ff00;--ch-text:#f8fafc;--ch-muted:#b8bfd0;--ch-border:rgba(255,255,255,.13);--ch-soft:#151515;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:var(--ch-text);letter-spacing:0;background:radial-gradient(circle at 78% 4%,#16081f 0,#080808 34%,#030303 100%)}
    .material-symbols-outlined{font-family:"Material Symbols Outlined";font-weight:400;font-style:normal;font-size:1.25rem;line-height:1;letter-spacing:normal;text-transform:none;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;word-wrap:normal;direction:ltr;-webkit-font-feature-settings:"liga";-webkit-font-smoothing:antialiased;font-variation-settings:"FILL" 0,"wght" 600,"GRAD" 0,"opsz" 24}
    .customhouse-header{--customhouse-header-height:86px;--customhouse-header-pad-x:clamp(24px,4.4vw,58px);--customhouse-header-text:#fff;position:relative;z-index:50;background:#101010;color:var(--customhouse-header-text);font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
    .customhouse-header__inner{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;width:min(100%,1440px);min-height:var(--customhouse-header-height);margin:0 auto;padding:20px var(--customhouse-header-pad-x) 12px;box-sizing:border-box}
    .customhouse-header__logo,.customhouse-header__nav a,.customhouse-header__icon,.customhouse-mobile-drawer__link,.customhouse-mobile-drawer__action{color:inherit;text-decoration:none}
    .customhouse-header__logo{display:inline-flex;align-items:center;gap:10px;justify-self:start;min-width:0}
    .customhouse-header__mark{display:inline-grid;place-items:center;width:74px;height:45px;color:#fff;line-height:1}
    .customhouse-header__mark svg{display:block;width:100%;height:100%;fill:currentColor}
    .customhouse-header__wordmark{font-family:Impact,Haettenschweiler,"Arial Narrow Bold",sans-serif;font-size:clamp(1.7rem,2.45vw,2.45rem);font-weight:900;letter-spacing:-.055em;line-height:.85;color:#fff;text-transform:uppercase}
    .customhouse-header__nav{display:flex;align-items:center;justify-content:center;gap:clamp(28px,4.5vw,58px)}
    .customhouse-header__nav a{font-size:clamp(.94rem,1.15vw,1.15rem);font-weight:950;text-transform:uppercase;letter-spacing:-.02em;transition:color .18s ease,transform .18s ease}
    .customhouse-header__nav a:hover,.customhouse-header__nav a:focus-visible{color:#c8ff00;transform:translateY(-1px);outline:0}
    .customhouse-header__actions{display:flex;align-items:center;justify-content:flex-end;gap:clamp(14px,2vw,22px)}
    .customhouse-header__icon{position:relative;display:inline-grid;place-items:center;width:34px;height:34px;border:0;background:transparent;color:#fff;padding:0;cursor:pointer}
    .customhouse-header__icon svg{display:block;width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
    .customhouse-header__cart-count{position:absolute;right:-6px;bottom:-4px;display:grid;place-items:center;min-width:17px;height:17px;padding:0 4px;border-radius:999px;background:#fff;color:#111;font-size:.68rem;font-weight:950;line-height:1}
    .customhouse-header__cart-count[hidden]{display:none}
    .customhouse-header__menu-button{display:none}
    .customhouse-mobile-drawer{position:fixed;inset:0;z-index:70;display:grid;grid-template-columns:minmax(260px,82vw) 1fr;pointer-events:none;visibility:hidden}
    .customhouse-mobile-drawer.is-open{pointer-events:auto;visibility:visible}
    .customhouse-mobile-drawer__panel{height:100%;padding:22px;background:#0b0b0c;box-shadow:22px 0 60px rgba(0,0,0,.42);transform:translateX(-100%);transition:transform .22s ease}
    .customhouse-mobile-drawer.is-open .customhouse-mobile-drawer__panel{transform:translateX(0)}
    .customhouse-mobile-drawer__backdrop{background:rgba(0,0,0,.62);opacity:0;transition:opacity .22s ease}
    .customhouse-mobile-drawer.is-open .customhouse-mobile-drawer__backdrop{opacity:1}
    .customhouse-mobile-drawer__top{display:flex;align-items:center;justify-content:space-between;gap:1rem;margin-bottom:2rem}
    .customhouse-mobile-drawer__close{display:grid;place-items:center;width:42px;height:42px;border:1px solid rgba(255,255,255,.15);border-radius:999px;background:rgba(255,255,255,.04);color:#fff}
    .customhouse-mobile-drawer__close svg{width:22px;height:22px;stroke:currentColor;stroke-width:2.5;stroke-linecap:round}
    .customhouse-mobile-drawer__nav{display:grid;gap:.6rem}
    .customhouse-mobile-drawer__link,.customhouse-mobile-drawer__action{display:flex;align-items:center;justify-content:space-between;min-height:48px;border-bottom:1px solid rgba(255,255,255,.1);color:#fff;font-size:1rem;font-weight:950;text-transform:uppercase}
    .customhouse-mobile-drawer__action{margin-top:1rem;border:1px solid rgba(138,44,255,.55);border-radius:10px;padding:0 1rem;background:rgba(138,44,255,.14)}
    .customhouse-global-footer{position:relative;z-index:1;margin-top:0;min-height:180px;padding:56px clamp(24px,6vw,72px);background:#050506;color:#f4f4f2;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;overflow:hidden}
    .customhouse-global-footer::before{content:"";position:absolute;top:10px;left:clamp(24px,6vw,80px);right:clamp(24px,6vw,80px);height:2px;background:#7d3cc7;box-shadow:0 0 12px #7d3cc7;opacity:.9}
    .customhouse-global-footer::after{content:"";position:absolute;inset:0;background:radial-gradient(circle at 12% 72%,rgba(125,60,199,.26),transparent 24%),radial-gradient(circle at 88% 45%,rgba(200,255,0,.1),transparent 18%),repeating-linear-gradient(90deg,rgba(255,255,255,.035) 0 1px,transparent 1px 6px);opacity:.45;pointer-events:none}
    .customhouse-global-footer__inner{position:relative;z-index:1;display:flex;align-items:center;justify-content:space-between;gap:2rem;max-width:1440px;margin:0 auto}
    .customhouse-global-footer__heading{margin:0 0 1rem;color:#fff;font-size:.95rem;font-weight:950;text-transform:uppercase}
    .customhouse-global-footer__socials,.customhouse-global-footer__links{display:flex;align-items:center;flex-wrap:wrap;gap:14px}
    .customhouse-global-footer__social{display:grid;place-items:center;width:40px;height:40px;border-radius:999px;color:#fff;text-decoration:none}
    .customhouse-global-footer__social svg{width:30px;height:30px;fill:none;stroke:currentColor;stroke-width:2}
    .customhouse-global-footer__links a{color:#f4f4f2;text-decoration:none;font-size:.95rem;font-weight:950;text-transform:uppercase;letter-spacing:.02em}
    .customhouse-global-footer__links a+a::before{content:"|";margin-right:14px;color:rgba(244,244,242,.72)}
    .customhouse-public-page,.customhouse-product-page{width:min(1180px,calc(100vw - 2rem));margin:0 auto;padding:0 0 2.5rem}
    .customhouse-public-hero{position:relative;z-index:2;min-height:260px;display:grid;align-content:center;gap:1.25rem;padding:2.15rem clamp(1.1rem,4vw,3rem) 2.35rem;border:1px solid rgba(255,255,255,.1);border-radius:0 0 12px 12px;background:radial-gradient(circle at 78% 20%,rgba(138,44,255,.16),transparent 28%),linear-gradient(100deg,#09090a 0%,#050506 46%,rgba(18,18,20,.92) 100%);overflow:visible}
    .customhouse-public-hero--with-banner{background-size:cover;background-position:center;background-repeat:no-repeat;background-origin:border-box;background-clip:border-box}
    .customhouse-public-hero::after{content:"";position:absolute;inset:0;background:linear-gradient(135deg,transparent 0 52%,rgba(200,255,0,.035) 52% 56%,transparent 56%);pointer-events:none}
    .customhouse-public-hero-copy{position:relative;z-index:3;max-width:470px}
    .customhouse-public-hero span,.customhouse-public-link{color:var(--ch-primary);font-size:.78rem;font-weight:800;text-transform:uppercase;text-decoration:none}
    .customhouse-public-hero h1{margin:.15rem 0 0;font-size:clamp(3rem,7vw,5.2rem);line-height:.88;text-transform:uppercase;font-family:Impact,Haettenschweiler,"Arial Narrow Bold",sans-serif;font-style:italic;font-weight:900}
    .customhouse-product-panel h1{margin:.15rem 0 0;font-size:clamp(1.85rem,3.4vw,3rem);line-height:1.02;text-transform:uppercase;font-family:Impact,Haettenschweiler,"Arial Narrow Bold",sans-serif;font-style:italic;font-weight:900}
    .customhouse-public-hero p,.customhouse-product-panel p{color:var(--ch-muted);line-height:1.45}
    .customhouse-public-socials{display:flex;flex-wrap:wrap;gap:.55rem;margin-top:1rem}
    .customhouse-public-social{display:grid;place-items:center;width:38px;height:38px;border:1px solid rgba(255,255,255,.14);border-radius:999px;background:rgba(255,255,255,.08);color:#fff;text-decoration:none;transition:background .18s ease,border-color .18s ease,color .18s ease,transform .18s ease}
    .customhouse-public-social:hover{border-color:rgba(200,255,0,.52);background:rgba(255,255,255,.14);color:var(--ch-service);transform:translateY(-1px)}
    .customhouse-public-social .material-symbols-outlined{color:inherit;font-size:1.18rem}
    .customhouse-public-stats{display:flex;flex-wrap:wrap;gap:.85rem;margin-top:1.2rem}
    .customhouse-public-stat{display:flex;align-items:center;justify-content:center;text-align:left;gap:.55rem;min-width:118px;padding:.72rem .8rem;border:1px solid rgba(200,255,0,.34);border-radius:10px;background:linear-gradient(180deg,rgba(200,255,0,.07),rgba(255,255,255,.02))}
    .customhouse-public-stat-icon{display:inline-flex;align-items:center;justify-content:center;width:auto;height:auto;color:var(--ch-service);background:transparent}
    .customhouse-public-stat-icon.material-symbols-outlined{font-size:1.8rem}
    .customhouse-public-stat strong{display:block;color:var(--ch-service);font-size:1.35rem;line-height:1}
    .customhouse-public-stat span{display:block;color:#fff;font-size:.7rem;font-weight:950;line-height:1;text-transform:uppercase}
    .customhouse-public-share{position:relative;z-index:40;display:flex;flex-wrap:wrap;align-items:center;gap:.65rem;margin-top:1rem;isolation:isolate}
    .customhouse-public-share-toggle,.customhouse-public-share-copy,.customhouse-public-share-menu a,.customhouse-public-share-menu button{display:inline-flex;align-items:center;justify-content:center;min-height:38px;border-radius:8px;font-size:.78rem;font-weight:950;text-decoration:none;text-transform:uppercase;cursor:pointer}
    .customhouse-public-share-toggle,.customhouse-public-share-copy{gap:.45rem;padding:.6rem .85rem;border:1px solid rgba(200,255,0,.52);background:rgba(200,255,0,.08);color:#fff}
    .customhouse-public-share-copy{border-color:rgba(138,44,255,.85);background:rgba(138,44,255,.12)}
    .customhouse-public-share-status{min-height:1.2rem;margin:0;color:var(--ch-service);font-size:.78rem;font-weight:850}
    .customhouse-public-share-menu{position:absolute;left:0;top:calc(100% + 8px);z-index:80;display:grid;width:min(220px,calc(100vw - 2rem));gap:4px;padding:.45rem;border:1px solid var(--ch-border);border-radius:8px;background:#080809;box-shadow:0 18px 42px rgba(0,0,0,.32)}
    .customhouse-public-share-menu[hidden]{display:none}
    .customhouse-public-share-menu a,.customhouse-public-share-menu button{width:100%;justify-content:flex-start;padding:.58rem .68rem;border:0;background:transparent;color:#fff;text-align:left;box-shadow:none}
    .customhouse-public-share-menu a:hover,.customhouse-public-share-menu a:focus,.customhouse-public-share-menu button:hover,.customhouse-public-share-menu button:focus{background:rgba(138,44,255,.18);color:var(--ch-service)}
    .customhouse-public-services{position:relative;z-index:1;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin:0 0 1.5rem;border:1px solid var(--ch-border);border-radius:12px;background:linear-gradient(180deg,rgba(255,255,255,.045),rgba(255,255,255,.02));overflow:hidden}
    .customhouse-public-service{display:flex;align-items:center;justify-content:center;text-align:left;gap:.85rem;padding:1.25rem 1.35rem}
    .customhouse-public-service+.customhouse-public-service{border-left:1px solid var(--ch-border)}
    .customhouse-public-service-icon{display:inline-flex;align-items:center;justify-content:center;width:auto;height:auto;background:transparent;color:var(--ch-service)}
    .customhouse-public-service-icon.material-symbols-outlined{font-size:1.9rem}
    .customhouse-public-service strong{display:block;color:#fff;font-size:.78rem;text-transform:uppercase}
    .customhouse-public-service span{display:block;color:var(--ch-muted);font-size:.83rem;margin-top:.18rem}
    .customhouse-public-toolbar{display:flex;align-items:center;justify-content:space-between;gap:1rem;margin:0 0 1.1rem}
    .customhouse-public-filter,.customhouse-public-sort{min-width:132px;border:1px solid var(--ch-border);border-radius:8px;background:rgba(255,255,255,.045);color:#fff;font-weight:850}
    .customhouse-public-filter{display:inline-flex;align-items:center;gap:.5rem;min-height:46px;padding:.7rem .9rem;cursor:pointer}
    .customhouse-public-filter:hover,.customhouse-public-filter[aria-expanded=true]{border-color:var(--ch-service);background:rgba(200,255,0,.07)}
    .customhouse-public-filter .material-symbols-outlined{color:var(--ch-service);font-size:1.15rem}
    .customhouse-public-filter-count{display:grid;min-width:20px;height:20px;place-items:center;border-radius:999px;background:var(--ch-primary);color:#fff;font-size:.68rem}
    .customhouse-public-filter-count[hidden]{display:none}
    .customhouse-public-toolbar-right{display:flex;align-items:center;gap:.65rem}
    .customhouse-public-sort{position:relative;display:flex;align-items:center;min-width:210px;min-height:46px;padding:0}
    .customhouse-public-sort select{width:100%;height:44px;appearance:none;border:0;outline:0;background:transparent;color:#fff;padding:0 2.6rem 0 .95rem;font:inherit;cursor:pointer}
    .customhouse-public-sort select option{background:#111216;color:#fff}
    .customhouse-public-sort .material-symbols-outlined{position:absolute;right:.75rem;color:var(--ch-service);pointer-events:none}
    .customhouse-public-view{display:flex;border:1px solid var(--ch-border);border-radius:8px;overflow:hidden;background:rgba(255,255,255,.04)}
    .customhouse-public-view span{display:grid;place-items:center;width:44px;height:44px;color:#b9bdc8}
    .customhouse-public-view span:first-child{background:var(--ch-primary);color:#fff}
    .customhouse-public-filter-panel{display:grid;gap:.8rem;margin:-.25rem 0 1rem;padding:1rem;border:1px solid var(--ch-border);border-radius:8px;background:#111216}
    .customhouse-public-filter-panel[hidden]{display:none}
    .customhouse-public-filter-head{display:flex;align-items:center;justify-content:space-between;gap:1rem}
    .customhouse-public-filter-head strong{font-size:.76rem;text-transform:uppercase}
    .customhouse-public-filter-clear{border:0;background:transparent;color:var(--ch-service);font-size:.7rem;font-weight:900;cursor:pointer}
    .customhouse-public-filter-options{display:flex;flex-wrap:wrap;gap:.5rem}
    .customhouse-public-filter-options button{min-height:34px;border:1px solid var(--ch-border);border-radius:999px;background:#17181d;color:#fff;padding:.45rem .8rem;font-size:.72rem;font-weight:850;cursor:pointer}
    .customhouse-public-filter-options button:hover,.customhouse-public-filter-options button[aria-pressed=true]{border-color:var(--ch-service);background:rgba(200,255,0,.08);color:var(--ch-service)}
    .customhouse-public-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem}
    .customhouse-public-grid>.customhouse-public-empty--filtered{grid-column:1/-1;padding:2rem 1rem;text-align:center}
    .customhouse-public-card{position:relative;display:grid;grid-template-rows:auto 1fr;border:1px solid rgba(255,255,255,.11);border-radius:8px;background:linear-gradient(150deg,rgba(255,255,255,.04),rgba(0,0,0,.92));overflow:hidden;text-decoration:none;color:#fff;min-width:0}
    .customhouse-public-card[hidden]{display:none}
    .customhouse-public-card-favorite{position:absolute;right:.8rem;top:.8rem;display:grid;place-items:center;width:34px;height:34px;border:1px solid rgba(138,44,255,.8);border-radius:999px;background:rgba(0,0,0,.5);color:var(--ch-primary);z-index:1}
    .customhouse-public-card-media{display:grid;place-items:center;aspect-ratio:1/1;background:linear-gradient(145deg,rgba(255,255,255,.08),#101012 46%,#080809);overflow:hidden}
    .customhouse-public-card img,.customhouse-product-media img{width:100%;height:100%;object-fit:cover}
    .customhouse-public-card-media img{object-fit:contain;object-position:center center;padding:.35rem}
    .customhouse-public-card-body{display:grid;gap:.45rem;padding:.85rem}
    .customhouse-public-card h3{min-height:2.34em;margin:0;color:#fff;font-size:.96rem;font-weight:950;line-height:1.17;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
    .customhouse-public-card p{margin:0;color:var(--ch-muted);font-size:.82rem;line-height:1.3}
    .customhouse-public-card strong{display:block;color:var(--ch-service);font-size:.95rem;font-weight:950}
    .customhouse-public-button,.customhouse-product-panel button{display:inline-flex;align-items:center;justify-content:center;border-radius:8px;font-weight:900;text-decoration:none;cursor:pointer}
    .customhouse-public-button{min-height:36px;border:1px solid rgba(138,44,255,.9);color:var(--ch-primary);font-size:.72rem;text-transform:uppercase}
    .customhouse-product-page{padding:3rem 0}
    .customhouse-product-layout{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(330px,.8fr);gap:3rem;align-items:start}
    .customhouse-product-gallery{display:grid;grid-template-columns:92px minmax(0,1fr);gap:1rem}
    .customhouse-product-thumbs{display:grid;align-content:start;gap:.75rem}
    .customhouse-product-thumb{display:grid;place-items:center;aspect-ratio:1/1;border:1px solid rgba(255,255,255,.18);border-radius:8px;background:#111;overflow:hidden;padding:0;cursor:pointer}
    .customhouse-product-thumb.is-active{border-color:var(--ch-primary);box-shadow:0 0 0 1px rgba(138,44,255,.35)}
    .customhouse-product-thumb img{width:100%;height:100%;object-fit:cover}
    .customhouse-product-media{display:grid;place-items:center;aspect-ratio:1/1;border:1px solid var(--ch-border);border-radius:8px;background:repeating-linear-gradient(135deg,#202020 0,#202020 2px,#1a1a1a 2px,#1a1a1a 7px);overflow:hidden}
    .customhouse-product-media img{object-fit:contain;padding:2rem}
    .customhouse-service-row{display:grid;grid-template-columns:repeat(3,1fr);margin-top:1rem;border:1px solid var(--ch-border);border-radius:8px;background:linear-gradient(180deg,rgba(255,255,255,.055),rgba(255,255,255,.025));overflow:hidden}
    .customhouse-service-row span{display:grid;gap:.1rem;padding:1rem 1.15rem;color:var(--ch-muted);font-size:.78rem}
    .customhouse-service-row span+span{border-left:1px solid var(--ch-border)}
    .customhouse-service-row strong{color:#fff;font-size:.76rem;text-transform:uppercase}
    .customhouse-product-panel{display:grid;gap:1.15rem;padding:.25rem 0 0}
    .customhouse-creator-line{display:flex;align-items:center;flex-wrap:wrap;gap:.45rem;color:var(--ch-primary);font-size:.9rem;font-weight:900}
    .customhouse-verified{display:inline-grid;place-items:center;width:18px;height:18px;border-radius:999px;background:var(--ch-primary);color:#fff;font-size:.72rem}
    .customhouse-product-price{margin:0;color:var(--ch-primary)!important;font-size:clamp(2rem,4vw,2.6rem);font-weight:950;line-height:1}
    .customhouse-product-description{max-width:36rem;margin:0;padding-bottom:1.2rem;border-bottom:1px solid var(--ch-border);font-size:1rem}
    .customhouse-locked-note{display:none}
    .customhouse-locked-details{display:grid;gap:.55rem;margin:0;padding:1rem;border:1px solid var(--ch-border);border-radius:8px;background:rgba(255,255,255,.045)}
    .customhouse-locked-details div{display:flex;align-items:center;justify-content:space-between;gap:1rem}
    .customhouse-locked-details dt{color:var(--ch-muted);font-size:.72rem;font-weight:950;text-transform:uppercase}
    .customhouse-locked-details dd{display:inline-flex;align-items:center;gap:.45rem;margin:0;color:#fff;font-weight:900;text-align:right}
    .customhouse-made-to-order-note{margin:0;color:var(--ch-muted);font-size:.86rem;line-height:1.42}
    .customhouse-acknowledgement{display:flex;align-items:flex-start;gap:.65rem;color:var(--ch-text);font-size:.86rem;font-weight:650;line-height:1.42;text-transform:none}
    .customhouse-acknowledgement input{width:18px;height:18px;margin:.1rem 0 0;accent-color:var(--ch-primary)}
    .customhouse-acknowledgement a{color:var(--ch-service)}
    .customhouse-product-form{display:grid;gap:1rem}
    .customhouse-field{display:grid;gap:.65rem;margin:0;font-weight:850;text-transform:uppercase}
    .customhouse-field select{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}
    .customhouse-option-header{display:flex;justify-content:space-between;gap:1rem;color:#fff;font-size:.78rem}
    .customhouse-option-header strong{color:var(--ch-muted)}
    .customhouse-option-pills{display:flex;flex-wrap:wrap;gap:.65rem}
    .customhouse-option-pill{display:inline-flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:.35rem;min-height:42px;border:1px solid rgba(138,44,255,.8);background:transparent;color:#fff;padding:.65rem 1rem;text-transform:uppercase;font-weight:850}
    .customhouse-option-pill.is-active{background:var(--ch-primary);border-color:var(--ch-primary);box-shadow:0 0 0 1px rgba(138,44,255,.35),0 10px 22px rgba(138,44,255,.24)}
    .customhouse-option-pill__price{font-size:.78rem;line-height:1;opacity:.82;text-transform:none;white-space:nowrap}
    .customhouse-field--color .customhouse-option-pill{min-height:58px;gap:.65rem;border-color:rgba(255,255,255,.18);background:rgba(255,255,255,.045);padding:.55rem .95rem .55rem .55rem}
    .customhouse-field--color .customhouse-option-pill.is-active{border-color:var(--ch-primary);background:rgba(138,44,255,.28)}
    .customhouse-swatch{width:40px;height:40px;border-radius:999px;border:1px solid rgba(255,255,255,.34);background:var(--ch-swatch,#555)}
    .customhouse-qty-row{display:flex;align-items:center;gap:.75rem}
    .customhouse-qty{display:inline-flex;align-items:center;border:1px solid rgba(255,255,255,.18);border-radius:8px;background:rgba(255,255,255,.045);overflow:hidden}
    .customhouse-qty button{width:42px;min-height:38px;border:0;background:transparent;color:#fff;font-size:1.2rem}
    .customhouse-qty input{width:52px;min-height:38px;border:0;background:transparent;color:#fff;text-align:center;font:inherit;font-weight:900}
    .customhouse-add-button{width:100%;min-height:56px;border:1px solid var(--ch-service);background:#000;color:#fff;text-transform:uppercase}
    .customhouse-more{position:relative;margin-top:2rem;border:1px solid rgba(138,44,255,.42);border-radius:14px;background:radial-gradient(circle at 82% 30%,rgba(200,255,0,.12),transparent 28%),linear-gradient(180deg,rgba(138,44,255,.12),rgba(255,255,255,.02));padding:2rem clamp(1rem,3vw,2rem) 1.35rem;overflow:hidden}
    .customhouse-more[hidden]{display:none}
    .customhouse-more__header{text-align:center;margin:0 auto 1.25rem;max-width:760px}
    .customhouse-more__crown{display:block;color:var(--ch-primary);font-size:1.55rem;line-height:1}
    .customhouse-more__title{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:.75rem;margin:.45rem 0 0;color:#fff;font-size:clamp(1.45rem,3vw,2.15rem);font-weight:950;text-transform:uppercase}
    .customhouse-more__title::before,.customhouse-more__title::after{content:"";display:block;width:46px;height:2px;background:var(--ch-primary)}
    .customhouse-more__title strong{color:var(--ch-service)}
    .customhouse-more__grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.95rem}
    .customhouse-more__card{position:relative;display:grid;grid-template-rows:auto 1fr auto;gap:.62rem;border:1px solid rgba(138,44,255,.38);border-radius:8px;background:linear-gradient(150deg,rgba(138,44,255,.18),rgba(6,6,10,.95) 42%,rgba(0,0,0,.82));padding:.75rem;text-decoration:none;color:#fff;min-width:0;box-shadow:0 18px 42px rgba(0,0,0,.2)}
    .customhouse-more__card[hidden]{display:none}
    .customhouse-more__favorite{position:absolute;right:.72rem;top:.72rem;display:grid;place-items:center;width:32px;height:32px;border:1px solid rgba(138,44,255,.82);border-radius:999px;background:rgba(0,0,0,.45);color:var(--ch-primary);font-size:1.1rem;line-height:1;z-index:1}
    .customhouse-more__image{display:grid;place-items:center;align-items:center;justify-items:center;justify-self:center;width:min(100%,178px);aspect-ratio:1/1;border-radius:7px;background:linear-gradient(145deg,rgba(138,44,255,.16),#101012 45%,#080809);overflow:hidden}
    .customhouse-more__image img{display:block;width:92%;height:92%;margin:auto;object-fit:contain;object-position:center center;padding:.2rem}
    .customhouse-more__body{display:grid;gap:.5rem;min-width:0}
    .customhouse-more__card h3{min-height:2.34em;margin:0;color:#fff;font-size:.94rem;font-weight:950;line-height:1.17;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
    .customhouse-more__price{display:block;color:var(--ch-service);font-size:.92rem;font-weight:950;text-align:left;white-space:nowrap}
    .customhouse-more__button{display:flex;align-items:center;justify-content:center;min-height:34px;border:1px solid rgba(138,44,255,.9);border-radius:5px;color:var(--ch-primary);font-size:.72rem;font-weight:950;text-transform:uppercase}
    .customhouse-more__controls{display:flex;justify-content:center;gap:8rem;margin-top:1rem}
    .customhouse-more__arrow{width:38px;height:38px;border:1px solid var(--ch-primary);border-radius:999px;background:rgba(0,0,0,.2);color:var(--ch-primary);font-size:1.45rem;line-height:1}
    [data-customhouse-cart-message],.customhouse-public-empty{color:var(--ch-muted)}
    @media(max-width:1100px){.customhouse-public-grid,.customhouse-more__grid{grid-template-columns:repeat(3,minmax(0,1fr))}.customhouse-public-services{grid-template-columns:repeat(2,minmax(0,1fr))}.customhouse-public-service:nth-child(3){border-left:0;border-top:1px solid var(--ch-border)}.customhouse-public-service:nth-child(4){border-top:1px solid var(--ch-border)}}
    @media(max-width:900px){.customhouse-header{--customhouse-header-height:82px;--customhouse-header-pad-x:clamp(14px,4vw,34px)}.customhouse-header__inner{grid-template-columns:1fr auto;min-height:var(--customhouse-header-height)}.customhouse-header__nav,.customhouse-header__profile-link{display:none}.customhouse-header__menu-button{display:inline-grid}.customhouse-header__mark{width:58px;height:36px}.customhouse-header__wordmark{font-size:clamp(1.28rem,5vw,1.7rem)}.customhouse-header__icon{width:32px;height:32px}.customhouse-header__icon svg{width:26px;height:26px}.customhouse-public-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.customhouse-product-layout{grid-template-columns:1fr;gap:1.5rem}.customhouse-product-page{padding:1rem 0 2rem}.customhouse-product-gallery{display:flex;flex-direction:column-reverse;gap:.75rem}.customhouse-product-thumbs{display:flex;gap:.65rem;overflow-x:auto;scroll-snap-type:x proximity;padding-bottom:.15rem}.customhouse-product-thumb{width:76px;min-width:76px;scroll-snap-align:start}.customhouse-service-row{grid-template-columns:1fr}.customhouse-service-row span+span{border-left:0;border-top:1px solid var(--ch-border)}.customhouse-more__grid{grid-template-columns:repeat(2,minmax(0,1fr))}.customhouse-more__controls{gap:4rem}.customhouse-global-footer__inner{align-items:flex-start;flex-direction:column}.customhouse-global-footer__links{gap:10px 0}.customhouse-global-footer__links a{font-size:.86rem}.customhouse-global-footer__links a+a::before{margin:0 10px}}
    @media(max-width:760px){.customhouse-public-page,.customhouse-product-page{width:min(100vw - 1rem,1180px)}.customhouse-public-hero{min-height:auto;padding:1.35rem 1rem 1.5rem;border-radius:0 0 10px 10px}.customhouse-public-hero h1{font-size:clamp(2.5rem,15vw,4rem)}.customhouse-public-socials{gap:.45rem}.customhouse-public-social{width:36px;height:36px}.customhouse-public-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.65rem}.customhouse-public-stat{min-width:0;padding:.6rem .58rem;gap:.45rem}.customhouse-public-stat-icon.material-symbols-outlined{font-size:1.6rem}.customhouse-public-share{align-items:stretch;flex-direction:column}.customhouse-public-share-toggle,.customhouse-public-share-copy{width:100%}.customhouse-public-share-menu{position:static;width:100%;margin-top:-.2rem}.customhouse-public-services{grid-template-columns:1fr}.customhouse-public-service+.customhouse-public-service{border-left:0;border-top:1px solid var(--ch-border)}.customhouse-public-service{padding:1.05rem}.customhouse-public-service-icon.material-symbols-outlined{font-size:1.7rem}.customhouse-public-toolbar{align-items:stretch;flex-direction:column}.customhouse-public-toolbar-right{width:100%;justify-content:space-between}.customhouse-public-filter,.customhouse-public-sort{width:100%;min-width:0}.customhouse-public-view{flex:0 0 auto}.customhouse-public-grid{grid-template-columns:1fr}.customhouse-product-panel h1{font-size:clamp(1.9rem,10vw,2.8rem)}.customhouse-product-media img{padding:1rem}.customhouse-option-pill{flex:1 1 auto}.customhouse-field--color .customhouse-option-pill{flex:0 1 calc(50% - .4rem)}.customhouse-more{padding:1.5rem .8rem 1rem}.customhouse-more__title::before,.customhouse-more__title::after{width:28px}.customhouse-more__grid{grid-template-columns:1fr}.customhouse-more__image{max-height:170px}.customhouse-more__card h3{font-size:.9rem}.customhouse-more__button{min-height:32px}}
    @media(max-width:760px){.customhouse-public-hero{padding:1.1rem .85rem 1.2rem}.customhouse-public-share{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem}.customhouse-public-share-toggle,.customhouse-public-share-copy{min-width:0;min-height:35px;padding:.5rem .55rem;font-size:.66rem}.customhouse-public-share-menu,.customhouse-public-share-status{grid-column:1/-1}.customhouse-public-services{grid-template-columns:repeat(2,minmax(0,1fr));margin-bottom:1rem}.customhouse-public-service+.customhouse-public-service{border-left:0;border-top:0}.customhouse-public-service:nth-child(even){border-left:1px solid var(--ch-border)}.customhouse-public-service:nth-child(n+3){border-top:1px solid var(--ch-border)}.customhouse-public-service{justify-content:flex-start;min-height:68px;gap:.5rem;padding:.65rem .55rem}.customhouse-public-service-icon.material-symbols-outlined{font-size:1.28rem}.customhouse-public-service strong{font-size:.62rem;line-height:1.15}.customhouse-public-service span{font-size:.66rem;line-height:1.2}.customhouse-public-toolbar{align-items:center;flex-direction:row;gap:.5rem;margin-bottom:.75rem}.customhouse-public-filter{width:auto;min-width:0;min-height:40px;flex:1;padding:.55rem .65rem;font-size:.72rem}.customhouse-public-toolbar-right{width:auto;min-width:0;flex:1}.customhouse-public-sort{width:100%;min-width:0;min-height:40px}.customhouse-public-sort select{height:38px;padding-left:.65rem;padding-right:2rem;font-size:.68rem}.customhouse-public-sort .material-symbols-outlined{right:.5rem;font-size:1rem}.customhouse-public-view{display:none}.customhouse-public-filter-panel{margin:-.15rem 0 .75rem;padding:.75rem}.customhouse-public-filter-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.4rem}.customhouse-public-filter-options button{min-width:0;padding:.4rem .45rem;font-size:.65rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.customhouse-public-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem}.customhouse-public-card-favorite{right:.45rem;top:.45rem;width:28px;height:28px;font-size:1rem}.customhouse-public-card-media img{padding:.2rem}.customhouse-public-card-body{gap:.35rem;padding:.55rem}.customhouse-public-card h3{font-size:.78rem}.customhouse-public-card p{font-size:.68rem}.customhouse-public-card strong{font-size:.8rem}.customhouse-public-button{min-height:31px;font-size:.62rem}.customhouse-public-grid>.customhouse-public-empty--filtered{padding:1.25rem .5rem}}
    .customhouse-header{--customhouse-header-content-width:1600px;--customhouse-logo-width-desktop:390px;--customhouse-logo-mark-width-desktop:133px;--customhouse-logo-mark-height-desktop:47px;--customhouse-logo-wordmark-size-desktop:42px;--customhouse-logo-width-mobile:160px;--customhouse-logo-mark-width-mobile:54px;--customhouse-logo-mark-height-mobile:19px;--customhouse-logo-wordmark-size-mobile:17px;--customhouse-drawer-logo-width:170px;--customhouse-drawer-logo-mark-width:58px;--customhouse-drawer-logo-mark-height:20px;--customhouse-drawer-logo-wordmark-size:18px;--customhouse-drawer-menu-font-size:14px;--customhouse-header-height:132px;--customhouse-header-pad-x:clamp(24px,4.4vw,58px);--customhouse-header-text:#fff;position:relative;z-index:50;display:block;width:100%;color:var(--customhouse-header-text);background:#050505}
    .customhouse-header__inner{box-sizing:border-box;width:min(100%,var(--customhouse-header-content-width));margin-inline:auto;min-height:var(--customhouse-header-height);display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:clamp(28px,4vw,54px);padding:22px var(--customhouse-header-pad-x) 12px}
    .customhouse-header__logo{--customhouse-logo-width:var(--customhouse-logo-width-desktop);--customhouse-logo-mark-width:var(--customhouse-logo-mark-width-desktop);--customhouse-logo-mark-height:var(--customhouse-logo-mark-height-desktop);--customhouse-logo-wordmark-size:var(--customhouse-logo-wordmark-size-desktop);display:inline-flex;align-items:center;gap:8px;width:var(--customhouse-logo-width);max-width:100%;min-width:0;line-height:1;filter:drop-shadow(0 2px 4px rgb(0 0 0 / .35))}
    .customhouse-header__mark{position:relative;width:var(--customhouse-logo-mark-width);height:var(--customhouse-logo-mark-height);flex:0 0 auto;display:block;color:#fff}
    .customhouse-header__logo-image{display:block;width:100%;height:auto;max-height:72px;object-fit:contain}
    .customhouse-header__wordmark{font-family:Impact,Haettenschweiler,"Arial Narrow Bold","Arial Narrow",sans-serif;font-size:var(--customhouse-logo-wordmark-size);font-weight:900;letter-spacing:0;line-height:1;font-stretch:condensed;white-space:nowrap}
    .customhouse-header__nav{display:flex;align-items:center;justify-content:flex-end;gap:clamp(14px,1.8vw,28px);min-width:0;overflow:hidden}
    .customhouse-header__nav a{font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:clamp(11px,.72vw,13px);font-weight:800;letter-spacing:.015em;line-height:1;white-space:nowrap;text-transform:uppercase;text-shadow:none}
    .customhouse-header__nav a[aria-current="page"],.customhouse-mobile-drawer__nav a[aria-current="page"]{color:#9bd21a}
    .customhouse-header__actions{display:flex;align-items:center;gap:clamp(18px,2.1vw,28px);min-width:0;justify-content:flex-end}
    .customhouse-header__icon{position:relative;display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;flex:0 0 auto}
    .customhouse-header__icon svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:3.1;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 2px 3px rgb(0 0 0 / .35))}
    .customhouse-header__profile{position:relative;display:block;flex:0 0 auto}
    .customhouse-header__profile>summary{box-sizing:border-box;display:inline-flex;width:30px;height:30px;min-width:30px;padding:0;list-style:none;cursor:pointer;border-radius:50%;color:#fff;background:transparent;transition:color .18s ease,background-color .18s ease,transform .18s ease}
    .customhouse-header__profile>summary svg{display:block;width:30px!important;height:30px!important;min-width:30px}
    .customhouse-header__profile>summary:hover,.customhouse-header__profile>summary:focus-visible,.customhouse-header__profile[open]>summary{color:#9bd21a;background:rgb(155 210 26 / .14);box-shadow:0 0 0 5px rgb(155 210 26 / .08);outline:none;transform:scale(1.06)}
    .customhouse-header__profile>summary::-webkit-details-marker{display:none}
    .customhouse-header__profile-menu{position:absolute;top:calc(100% + 14px);right:0;z-index:20;display:grid;gap:4px;width:min(280px,calc(100vw - 32px));padding:12px;border:1px solid rgb(255 255 255 / .14);border-radius:12px;color:#fff;background:rgb(8 9 10 / .98);box-shadow:0 18px 48px rgb(0 0 0 / .38)}
    .customhouse-header__profile-menu a{padding:11px 12px;border-radius:8px;color:inherit;font-weight:700;text-decoration:none}
    .customhouse-header__profile-menu a:hover,.customhouse-header__profile-menu a:focus-visible{color:#111;background:#9bd21a;outline:none}
    .customhouse-header__profile-choice{display:grid;gap:6px;margin-top:2px;padding-block:13px;border-top:1px solid rgb(255 255 255 / .1)}
    .customhouse-header__profile-choice strong{display:block;font:inherit;line-height:1.1}
    .customhouse-header__profile-choice small{display:block;color:rgba(255,255,255,.68);font-size:.74rem;font-weight:500;line-height:1.45;text-transform:none}
    .customhouse-header__profile-choice:hover small,.customhouse-header__profile-choice:focus-visible small{color:#111}
    .customhouse-header__profile-name{margin:0 0 6px;padding:7px 12px 12px;border-bottom:1px solid rgb(255 255 255 / .14);font-size:.875rem;font-weight:800;overflow-wrap:anywhere}
    html.customhouse-mobile-drawer-open,html.customhouse-mobile-drawer-open body{overflow:hidden}
    .customhouse-mobile-drawer__overlay{position:fixed;inset:0;z-index:998;display:block;border:0;background:rgb(0 0 0 / .34);opacity:0;pointer-events:none;transition:opacity .24s ease}
    .customhouse-mobile-drawer__overlay.is-open{opacity:1;pointer-events:auto}
    .customhouse-mobile-drawer{position:fixed;inset:0 0 0 auto;z-index:999;box-sizing:border-box;display:flex;width:min(84vw,420px);max-width:calc(100vw - 24px);height:100vh;height:100dvh;flex-direction:column;overflow-y:auto;padding:clamp(28px,8vw,46px) clamp(20px,5.8vw,34px) 32px;color:#fff;background:radial-gradient(circle at 28% 22%,rgb(255 255 255 / .055),transparent 30%),linear-gradient(145deg,#070707,#121212 56%,#080808);box-shadow:-18px 0 34px rgb(0 0 0 / .42);opacity:0;pointer-events:none;visibility:visible;transform:translateX(105%);transition:transform .28s ease,opacity .24s ease}
    .customhouse-mobile-drawer::before{content:"";position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(90deg,rgb(255 255 255 / .025) 1px,transparent 1px),linear-gradient(0deg,rgb(255 255 255 / .018) 1px,transparent 1px);background-size:19px 23px;opacity:.42}
    .customhouse-mobile-drawer.is-open{opacity:1;pointer-events:auto;transform:translateX(0)}
    .customhouse-mobile-drawer__header,.customhouse-mobile-drawer__nav,.customhouse-mobile-drawer__account{position:relative;z-index:1}
    .customhouse-mobile-drawer__header{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:clamp(34px,9vw,58px)}
    .customhouse-mobile-drawer__logo{--customhouse-logo-width:var(--customhouse-drawer-logo-width);--customhouse-logo-mark-width:var(--customhouse-drawer-logo-mark-width);--customhouse-logo-mark-height:var(--customhouse-drawer-logo-mark-height);--customhouse-logo-wordmark-size:var(--customhouse-drawer-logo-wordmark-size);gap:7px}
    .customhouse-mobile-drawer__close{display:inline-flex;width:clamp(36px,9vw,46px);height:clamp(36px,9vw,46px);align-items:center;justify-content:center;flex:0 0 auto;padding:0;border:0;color:#fff;background:transparent;cursor:pointer}
    .customhouse-mobile-drawer__close svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round}
    .customhouse-mobile-drawer__nav{display:grid;margin-bottom:clamp(34px,9vw,54px)}
    .customhouse-mobile-drawer__nav a,.customhouse-mobile-drawer__account a{display:grid;grid-template-columns:clamp(30px,8vw,42px) minmax(0,1fr);align-items:center;gap:clamp(12px,3.8vw,20px);color:#fff;font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:var(--customhouse-drawer-menu-font-size);font-weight:800;letter-spacing:.015em;line-height:1.1;text-decoration:none;text-transform:uppercase}
    .customhouse-mobile-drawer__nav a{min-height:clamp(62px,17vw,86px);border-bottom:1px solid rgb(255 255 255 / .18)}
    .customhouse-mobile-drawer__line-icon{color:#9bd21a}
    .customhouse-mobile-drawer__line-icon svg,.customhouse-mobile-drawer__account-icon svg{width:clamp(24px,6.5vw,34px);height:clamp(24px,6.5vw,34px);fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
    .customhouse-mobile-drawer__account{display:grid;gap:22px;margin-top:auto;padding-bottom:8px}
    #FooterStrip-customhouse-app{position:relative;isolation:isolate;overflow:hidden;width:100%;min-height:var(--footer-min-height);padding:var(--footer-padding-top) var(--footer-padding-x) var(--footer-padding-bottom);background:var(--footer-bg);color:var(--footer-text);box-sizing:border-box}
    #FooterStrip-customhouse-app::before{content:"";position:absolute;z-index:3;top:var(--footer-line-offset);left:var(--footer-line-inset);right:var(--footer-line-inset);height:var(--footer-line-height);background:var(--footer-accent);opacity:var(--footer-line-opacity);box-shadow:0 0 10px var(--footer-accent)}
    #FooterStrip-customhouse-app .footer-strip__image,#FooterStrip-customhouse-app .footer-strip__texture{position:absolute;inset:0;pointer-events:none}
    #FooterStrip-customhouse-app .footer-strip__image{z-index:0;background-repeat:no-repeat;background-size:cover;opacity:var(--footer-image-opacity)}
    #FooterStrip-customhouse-app .footer-strip__texture{z-index:1;opacity:var(--footer-texture-opacity);background:radial-gradient(circle at 50% 40%,rgba(255,255,255,.22) 0 1px,transparent 1.6px) 0 0/13px 11px,radial-gradient(circle at 40% 60%,rgba(255,255,255,.16) 0 1px,transparent 1.9px) 4px 5px/21px 17px,radial-gradient(ellipse at 58% 42%,rgba(255,255,255,.18),transparent 34%),linear-gradient(90deg,rgba(255,255,255,.04),transparent 18%,rgba(255,255,255,.09) 50%,transparent 82%);mix-blend-mode:screen}
    #FooterStrip-customhouse-app .footer-strip__inner{position:relative;z-index:2;min-height:calc(var(--footer-min-height) - var(--footer-padding-top) - var(--footer-padding-bottom));max-width:var(--footer-max-width);margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:var(--footer-group-gap);box-sizing:border-box}
    #FooterStrip-customhouse-app .footer-strip__social{display:grid;gap:11px;min-width:max-content}
    #FooterStrip-customhouse-app .footer-strip__heading,#FooterStrip-customhouse-app .footer-strip__link{margin:0;color:var(--footer-text);font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-style:normal;font-weight:var(--footer-text-weight);line-height:1.05;letter-spacing:.015em;text-transform:uppercase;text-decoration:none;text-shadow:none}
    #FooterStrip-customhouse-app .footer-strip__heading{font-size:var(--footer-label-size)}
    #FooterStrip-customhouse-app .footer-strip__icons{display:flex;align-items:center;gap:var(--footer-icon-gap);min-height:var(--footer-icon-size)}
    #FooterStrip-customhouse-app .footer-strip__icon{width:var(--footer-icon-size);height:var(--footer-icon-size);display:inline-flex;align-items:center;justify-content:center;color:var(--footer-text);flex:0 0 auto;text-decoration:none}
    #FooterStrip-customhouse-app .footer-strip__icon svg{width:100%;height:100%;display:block;object-fit:contain;fill:currentColor}
    #FooterStrip-customhouse-app .footer-strip__icon svg rect,#FooterStrip-customhouse-app .footer-strip__icon svg circle{fill:none;stroke:currentColor;stroke-width:2.15}
    #FooterStrip-customhouse-app .footer-strip__icon svg .footer-strip__icon-dot{fill:currentColor;stroke:none}
    #FooterStrip-customhouse-app .footer-strip__icon svg .footer-strip__facebook-circle{fill:currentColor;stroke:none}
    #FooterStrip-customhouse-app .footer-strip__icon svg .footer-strip__facebook-f{fill:var(--footer-icon-cutout)}
    #FooterStrip-customhouse-app .footer-strip__links{display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:10px var(--footer-link-gap);max-width:100%}
    #FooterStrip-customhouse-app .footer-strip__link{position:relative;display:inline-flex;align-items:center;min-height:24px;font-size:var(--footer-link-size);white-space:nowrap}
    #FooterStrip-customhouse-app .footer-strip__link+.footer-strip__link::before{content:"";width:2px;height:18px;margin-right:var(--footer-link-gap);background:currentColor;opacity:.55}
    @media screen and (min-width:901px) and (max-width:1500px){.customhouse-header{--customhouse-logo-width-desktop:320px;--customhouse-logo-mark-width-desktop:108px;--customhouse-logo-wordmark-size-desktop:35px}.customhouse-header__inner{gap:clamp(18px,2.2vw,32px)}.customhouse-header__nav{gap:clamp(12px,1.5vw,22px)}.customhouse-header__nav a{font-size:clamp(11px,.68vw,12px)}}
    @media screen and (min-width:901px){.customhouse-header__menu-button{display:none!important}.customhouse-header__nav{display:flex!important}.customhouse-header__profile{display:block!important}}
    @media screen and (max-width:900px){.customhouse-header{position:relative;--customhouse-header-height:clamp(74px,10vw,94px);--customhouse-header-pad-x:clamp(14px,4vw,34px);background:rgb(6 7 8 / .96)}.customhouse-header__inner{min-height:var(--customhouse-header-height);grid-template-columns:minmax(0,1fr) auto;gap:clamp(10px,2.4vw,24px);padding-top:clamp(14px,2.2vw,20px);padding-bottom:12px}.customhouse-header__nav{display:none}.customhouse-header__profile{display:none}.customhouse-header__logo{--customhouse-logo-width:clamp(var(--customhouse-logo-width-mobile),24vw,var(--customhouse-logo-width-desktop));--customhouse-logo-mark-width:clamp(var(--customhouse-logo-mark-width-mobile),7.2vw,var(--customhouse-logo-mark-width-desktop));--customhouse-logo-mark-height:clamp(var(--customhouse-logo-mark-height-mobile),2.6vw,var(--customhouse-logo-mark-height-desktop));--customhouse-logo-wordmark-size:clamp(var(--customhouse-logo-wordmark-size-mobile),2.45vw,var(--customhouse-logo-wordmark-size-desktop));gap:7px}.customhouse-header__logo-image{max-height:54px}.customhouse-header__actions{gap:clamp(10px,2.2vw,18px)}.customhouse-header__icon{width:clamp(28px,3.6vw,34px);height:clamp(28px,3.6vw,34px)}.customhouse-header__icon svg{stroke-width:2.6}.customhouse-header__menu-button{display:inline-flex;color:#9bd21a}.customhouse-header__menu-button svg{stroke-width:2.8}}
    @media screen and (max-width:749px){.customhouse-header{--customhouse-header-height:94px;--customhouse-header-pad-x:clamp(13px,4.5vw,22px)}.customhouse-header__inner{gap:10px;padding-top:16px;padding-bottom:12px}.customhouse-header__logo{--customhouse-logo-width:var(--customhouse-logo-width-mobile);--customhouse-logo-mark-width:var(--customhouse-logo-mark-width-mobile);--customhouse-logo-mark-height:var(--customhouse-logo-mark-height-mobile);--customhouse-logo-wordmark-size:var(--customhouse-logo-wordmark-size-mobile)}.customhouse-header__actions{gap:clamp(10px,3vw,18px)}.customhouse-header__icon{width:clamp(28px,8vw,34px);height:clamp(28px,8vw,34px)}.customhouse-mobile-drawer{width:min(82vw,390px)}#FooterStrip-customhouse-app{min-height:auto;padding-right:var(--footer-mobile-padding-x);padding-left:var(--footer-mobile-padding-x)}#FooterStrip-customhouse-app .footer-strip__inner{min-height:auto;flex-direction:column;align-items:center;justify-content:center;gap:22px;text-align:center}#FooterStrip-customhouse-app .footer-strip__social{justify-items:center;min-width:0;width:100%}#FooterStrip-customhouse-app .footer-strip__heading{font-size:var(--footer-mobile-label-size)}#FooterStrip-customhouse-app .footer-strip__icon{width:var(--footer-mobile-icon-size);height:var(--footer-mobile-icon-size)}#FooterStrip-customhouse-app .footer-strip__links{width:100%;justify-content:center;row-gap:8px}#FooterStrip-customhouse-app .footer-strip__link{font-size:var(--footer-mobile-link-size);min-height:22px;white-space:normal;overflow-wrap:anywhere}}
  </style>`;
}

export function creatorTermsHtml(input: {
  title: string;
  body: string;
}, locale: AppLocale = "sv") {
  const paragraphs = String(input.body || "")
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map((paragraph) => `<p>${escapeHtml(paragraph).replaceAll("\n", "<br>")}</p>`)
    .join("");
  return `<!doctype html>
    <html lang="${locale}">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>${escapeHtml(input.title)} | Custom House</title>
        <meta name="description" content="${locale === "en" ? "Creator Terms &amp; Conditions for Custom House applicants." : "Villkor för dig som ansöker om att bli Creator hos Custom House."}">
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&amp;display=swap" rel="stylesheet">
        ${publicCss()}
        <style>
          .customhouse-terms-page{width:min(920px,calc(100vw - 2rem));margin:0 auto;padding:clamp(2rem,6vw,5rem) 0}
          .customhouse-terms-card{padding:clamp(1.25rem,5vw,3.5rem);border:1px solid rgba(255,255,255,.13);border-radius:14px;background:linear-gradient(145deg,rgba(255,255,255,.055),rgba(0,0,0,.94));box-shadow:0 24px 70px rgba(0,0,0,.28)}
          .customhouse-terms-card small{display:block;margin-bottom:.65rem;color:#c8ff00;font-size:.78rem;font-weight:900;letter-spacing:.08em;text-transform:uppercase}
          .customhouse-terms-card h1{margin:0 0 2rem;color:#fff;font-family:Impact,Haettenschweiler,"Arial Narrow Bold",sans-serif;font-size:clamp(2.35rem,7vw,4.8rem);font-style:italic;line-height:.95;text-transform:uppercase}
          .customhouse-terms-content{color:#d8dbe4;font-size:1rem;line-height:1.75}
          .customhouse-terms-content p{margin:0 0 1.35rem;white-space:normal}
          .customhouse-terms-content p:last-child{margin-bottom:0}
        </style>
      </head>
      <body data-customhouse>
        <main class="customhouse-terms-page" data-customhouse>
          <article class="customhouse-terms-card">
            <small>${locale === "en" ? "Creator application" : "Creator-ansökan"}</small>
            <h1>${escapeHtml(input.title)}</h1>
            <div class="customhouse-terms-content">${paragraphs}</div>
          </article>
        </main>
      </body>
    </html>`;
}

export function creatorContentPaginationModel(
  totalItems: number,
  requestedPage: number,
  requestedPageSize = 12,
) {
  const total = Number.isFinite(totalItems) ? Math.max(0, Math.floor(totalItems)) : 0;
  const normalizedPageSize = Number.isFinite(requestedPageSize)
    ? Math.floor(requestedPageSize)
    : 0;
  const pageSize = normalizedPageSize >= 1 ? normalizedPageSize : 12;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const candidatePage = Number.isFinite(requestedPage)
    ? Math.max(1, Math.floor(requestedPage))
    : 1;
  const page = Math.min(candidatePage, pageCount);
  const start = Math.min((page - 1) * pageSize, total);
  return {
    page,
    pageCount,
    pageSize,
    start,
    end: Math.min(start + pageSize, total),
  };
}

export function creatorContentCombinedMatch(input: {
  hasQuery: boolean;
  hasActiveFilters: boolean;
  searchMatch: boolean;
  filterMatch: boolean;
}) {
  return input.hasQuery && input.hasActiveFilters
    ? input.searchMatch || input.filterMatch
    : input.searchMatch && input.filterMatch;
}

export function creatorContentHtml(
  input: Awaited<ReturnType<typeof loadPublicCreatorContent>>,
  options: { assetOrigin?: string; locale?: AppLocale } = {},
) {
  const locale = options.locale || "sv";
  const copy = creatorContentCopy(locale);
  const assetOrigin = String(options.assetOrigin || "").replace(/\/+$/, "");
  const heroImageUrl = `${assetOrigin}/images/customhouse-creator-community-hero.png`;
  const categoryChips = [
    { value: "All", label: copy.all },
    ...input.categories.map((category) => ({ value: category, label: category })),
  ]
    .map(
      (category, index) =>
        `<button class="customhouse-creator-content__chip${index === 0 ? " is-active" : ""}" type="button" data-creator-content-category="${escapeHtml(category.value)}" aria-pressed="${index === 0 ? "true" : "false"}">${escapeHtml(category.label)}</button>`,
    )
    .join("");
  const featuredCreators = input.featuredCreators.length
    ? input.featuredCreators
        .map((creator) => {
          const initials = creator.displayName
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0] || "")
            .join("")
            .toUpperCase();
          return `<article class="customhouse-creator-content__creator">
            <a class="customhouse-creator-content__creator-media" href="${escapeHtml(urlWithLocale(creator.viewUrl, locale))}" aria-label="${escapeHtml(copy.viewCreator)}: ${escapeHtml(creator.displayName)}">
              ${
                creator.profileImageUrl
                  ? `<img src="${escapeHtml(creator.profileImageUrl)}" alt="${escapeHtml(creator.displayName)}" loading="lazy">`
                  : `<span aria-hidden="true">${escapeHtml(initials || "CH")}</span>`
              }
            </a>
            <div class="customhouse-creator-content__creator-copy">
              <strong>${escapeHtml(creator.displayName)}</strong>
              <small>@${escapeHtml(creator.publicHandle)}</small>
              ${creator.categories.length ? `<p>${escapeHtml(creator.categories.slice(0, 2).join(" · "))}</p>` : ""}
            </div>
            <a class="customhouse-creator-content__creator-action" href="${escapeHtml(urlWithLocale(creator.viewUrl, locale))}">${escapeHtml(copy.viewCreator).toUpperCase()}</a>
          </article>`;
        })
        .join("")
    : `<p class="customhouse-creator-content__empty-inline">${escapeHtml(copy.featuredEmpty)}</p>`;
  const checkboxGroup = (
    title: string,
    name: string,
    values: Array<{ value: string; label: string }>,
  ) =>
    values.length
      ? `<details class="customhouse-creator-content__filter-group" data-creator-content-filter-option-group data-filter-option-page="1">
          <summary><span data-creator-content-filter-title>${escapeHtml(title)}</span></summary>
          <div class="customhouse-creator-content__filter-options">
            <div class="customhouse-creator-content__filter-tools" data-creator-content-filter-tools hidden>
              <div class="customhouse-creator-content__filter-search">
                <input type="search" autocomplete="off" placeholder="${escapeHtml(copy.searchWithin)} ${escapeHtml(title.toLocaleLowerCase())}" aria-label="${escapeHtml(copy.searchOptions)} ${escapeHtml(title)}" data-creator-content-filter-search>
                <span aria-hidden="true">⌕</span>
              </div>
            </div>
            <div class="customhouse-creator-content__filter-option-list" data-creator-content-filter-option-list>
            ${values
              .map(
                ({ value, label }) =>
                  `<label data-creator-content-filter-option data-creator-content-filter-label="${escapeHtml(label.toLocaleLowerCase())}"><input type="checkbox" name="${escapeHtml(name)}" value="${escapeHtml(value)}" data-creator-content-filter> <span>${escapeHtml(label)}</span></label>`,
              )
              .join("")}
            </div>
            <p class="customhouse-creator-content__filter-no-results" data-creator-content-filter-no-results hidden>${escapeHtml(copy.noMatchingOptions)}</p>
            <div class="customhouse-creator-content__filter-pagination" data-creator-content-filter-pagination hidden>
              <button type="button" aria-label="${escapeHtml(copy.previousOptions)} ${escapeHtml(title)}" data-creator-content-filter-page-prev>←</button>
              <span data-creator-content-filter-page-status aria-live="polite">1 / 1</span>
              <button type="button" aria-label="${escapeHtml(copy.nextOptions)} ${escapeHtml(title)}" data-creator-content-filter-page-next>→</button>
            </div>
          </div>
        </details>`
      : "";
  const creatorFilters = checkboxGroup(
    "Creator",
    "creator",
    input.filters.creators.map((creator) => ({
      value: creator.id,
      label: creator.displayName,
    })),
  );
  const productTypeFilters = checkboxGroup(
    copy.productType,
    "productType",
    input.filters.productTypes.map((value) => ({ value, label: value })),
  );
  const tagFilters = checkboxGroup(
    copy.tag,
    "tags",
    input.filters.tags.map((value) => ({ value: value.toLocaleLowerCase(), label: value })),
  );
  const sizeFilters = checkboxGroup(
    copy.size,
    "size",
    input.filters.sizes.map((value) => ({ value, label: value })),
  );
  const colorFilters = checkboxGroup(
    copy.color,
    "color",
    input.filters.colors.map((value) => ({ value, label: value })),
  );
  const availabilityFilters = input.products.length
    ? checkboxGroup(
        copy.availability,
        "availability",
        [
          { value: "available", label: copy.inStock },
          ...(input.filters.availability
            ? [{ value: "unavailable", label: copy.soldOut }]
            : []),
        ],
      )
    : "";
  const priceFilter = input.filters.price
    ? `<details class="customhouse-creator-content__filter-group customhouse-creator-content__filter-group--price">
        <summary><span data-creator-content-filter-title>${escapeHtml(copy.price)}</span></summary>
        <div class="customhouse-creator-content__filter-options">
        <div>
          <label>${escapeHtml(copy.min)}<input type="number" min="${escapeHtml(String(input.filters.price.min))}" max="${escapeHtml(String(input.filters.price.max))}" placeholder="${escapeHtml(String(input.filters.price.min))}" data-creator-content-price-min></label>
          <label>${escapeHtml(copy.max)}<input type="number" min="${escapeHtml(String(input.filters.price.min))}" max="${escapeHtml(String(input.filters.price.max))}" placeholder="${escapeHtml(String(input.filters.price.max))}" data-creator-content-price-max></label>
        </div>
        <small>${escapeHtml(input.filters.price.currencyCode)}</small>
        </div>
      </details>`
    : "";
  const productCards = input.products.length
    ? input.products
        .map((product) => {
          const creatorInitial = product.creatorDisplayName.slice(0, 1).toUpperCase();
          const price =
            product.price.min === product.price.max
              ? formatMoney(String(product.price.min), product.price.currencyCode)
              : `${formatMoney(String(product.price.min), product.price.currencyCode)} – ${formatMoney(String(product.price.max), product.price.currencyCode)}`;
          const searchText = [
            product.creatorDisplayName,
            product.creatorHandle,
            product.creatorPublicHandle,
            product.collectionName,
            product.title,
            product.productType,
            ...product.creatorCategories,
            ...product.creatorContentTags,
          ]
            .join(" ")
            .toLocaleLowerCase();
          return `<article
            class="customhouse-creator-content__product"
            data-creator-content-product
            data-product-id="${escapeHtml(product.id)}"
            data-search="${escapeHtml(searchText)}"
            data-creator="${escapeHtml(product.creatorId)}"
            data-tags="${escapeHtml(product.creatorContentTags.map((value) => value.toLocaleLowerCase()).join("||"))}"
            data-product-type="${escapeHtml(product.productType)}"
            data-sizes="${escapeHtml(product.sizes.join("||"))}"
            data-colors="${escapeHtml(product.colors.join("||"))}"
            data-price-min="${escapeHtml(String(product.price.min))}"
            data-price-max="${escapeHtml(String(product.price.max))}"
            data-available="${product.available ? "true" : "false"}"
            data-published="${escapeHtml(product.publishedAt || "")}">
            <a class="customhouse-creator-content__product-media" href="${escapeHtml(urlWithLocale(product.viewUrl, locale))}">
              ${
                product.imageUrl
                  ? `<img src="${escapeHtml(product.imageUrl)}" alt="${escapeHtml(product.title)}" loading="lazy">`
                  : `<span aria-hidden="true">CH</span>`
              }
              ${product.available ? "" : `<em>${escapeHtml(copy.soldOut).toUpperCase()}</em>`}
            </a>
            <div class="customhouse-creator-content__product-body">
              <a class="customhouse-creator-content__product-creator" href="${escapeHtml(urlWithLocale(product.creatorUrl, locale))}">
                <span class="customhouse-creator-content__mini-avatar">
                  ${product.creatorAvatarUrl ? `<img src="${escapeHtml(product.creatorAvatarUrl)}" alt="" loading="lazy">` : escapeHtml(creatorInitial)}
                </span>
                <span><small>CustomHouse Creator</small><strong>${escapeHtml(product.creatorDisplayName)}</strong></span>
              </a>
              <h3><a href="${escapeHtml(urlWithLocale(product.viewUrl, locale))}">${escapeHtml(product.title)}</a></h3>
              ${product.creatorContentTags.length ? `<div class="customhouse-creator-content__product-tags">${product.creatorContentTags.slice(0, 3).map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>` : ""}
              <p class="customhouse-creator-content__product-type">${escapeHtml(product.productType)}</p>
              <strong class="customhouse-creator-content__price">${escapeHtml(price)}</strong>
              <a class="customhouse-creator-content__buy" href="${escapeHtml(urlWithLocale(product.viewUrl, locale))}">${escapeHtml(copy.buyProduct).toUpperCase()}</a>
            </div>
          </article>`;
        })
        .join("")
    : "";
  return html(`<!doctype html>
    <html lang="${locale}">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Creator Community | CustomHouse</title>
        ${publicCss()}
        <style>
          .customhouse-creator-content-page{--cc-bg:#060708;--cc-panel:#111216;--cc-panel-2:#17181d;--cc-line:#303139;--cc-text:#f7f7f4;--cc-muted:#a1a3ad;--cc-lime:#b7ff00;--cc-purple:#872cff;min-height:100vh;background:var(--cc-bg);color:var(--cc-text);font-family:Arial,Helvetica,sans-serif}.customhouse-creator-content-page *{box-sizing:border-box}.customhouse-creator-content-page a{color:inherit}.customhouse-creator-content__container{width:min(1440px,calc(100% - 48px));margin:0 auto}.customhouse-creator-content__breadcrumb{display:flex;gap:9px;align-items:center;padding:20px 0 14px;color:#7f818c;font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}.customhouse-creator-content__breadcrumb span:last-child{color:var(--cc-purple)}.customhouse-creator-content__hero{position:relative;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(360px,.95fr);min-height:420px;overflow:hidden;border:1px solid var(--cc-line);background:linear-gradient(115deg,#07080a 0 48%,#181922 48% 100%)}.customhouse-creator-content__hero-copy{position:relative;z-index:2;display:flex;flex-direction:column;justify-content:center;padding:52px}.customhouse-creator-content__eyebrow{margin:0 0 12px;color:var(--cc-lime);font-size:12px;font-weight:900;letter-spacing:.16em}.customhouse-creator-content__hero h1{max-width:700px;margin:0;font-size:clamp(54px,6vw,94px);font-style:italic;font-weight:950;letter-spacing:-.07em;line-height:.82}.customhouse-creator-content__hero h1 span{display:block;color:var(--cc-lime)}.customhouse-creator-content__hero-copy>p:last-child{max-width:600px;margin:26px 0 0;color:#d2d3d8;font-size:16px;line-height:1.55}.customhouse-creator-content__hero-art{position:relative;min-height:420px;overflow:hidden;background:#0d0e12}.customhouse-creator-content__hero-art img{display:block;width:100%;height:100%;min-height:420px;object-fit:cover;object-position:center 48%}.customhouse-creator-content__benefits{display:grid;grid-template-columns:repeat(4,1fr);border:1px solid var(--cc-line);border-top:0;background:#0d0e11}.customhouse-creator-content__benefit{display:grid;grid-template-columns:38px 1fr;gap:10px;align-items:center;min-height:82px;padding:14px 22px;border-right:1px solid var(--cc-line)}.customhouse-creator-content__benefit:last-child{border-right:0}.customhouse-creator-content__benefit b{color:var(--cc-lime);font-size:22px}.customhouse-creator-content__benefit strong,.customhouse-creator-content__benefit small{display:block}.customhouse-creator-content__benefit strong{font-size:12px}.customhouse-creator-content__benefit small{margin-top:4px;color:var(--cc-muted);font-size:10px}.customhouse-creator-content__discovery{padding:42px 0 82px}.customhouse-creator-content__search{position:relative}.customhouse-creator-content__search input{width:100%;height:58px;border:1px solid var(--cc-line);border-radius:6px;outline:0;background:var(--cc-panel);color:var(--cc-text);padding:0 58px 0 20px;font:700 14px/1 Arial}.customhouse-creator-content__search input:focus{border-color:var(--cc-purple);box-shadow:0 0 0 3px rgba(135,44,255,.18)}.customhouse-creator-content__search span{position:absolute;right:20px;top:50%;transform:translateY(-50%);color:var(--cc-lime);font-size:24px}.customhouse-creator-content__chips{display:flex;gap:9px;overflow:auto;padding:16px 0 4px;scrollbar-width:none}.customhouse-creator-content__chips::-webkit-scrollbar{display:none}.customhouse-creator-content__chip{flex:0 0 auto;min-height:37px;border:1px solid var(--cc-line);border-radius:999px;background:var(--cc-panel);color:var(--cc-text);padding:0 17px;font-size:11px;font-weight:800;cursor:pointer}.customhouse-creator-content__chip.is-active{border-color:var(--cc-lime);background:rgba(183,255,0,.09);color:var(--cc-lime)}.customhouse-creator-content__section-heading{display:flex;align-items:end;justify-content:space-between;gap:20px;margin:42px 0 18px}.customhouse-creator-content__section-heading p{margin:0 0 7px;color:var(--cc-lime);font-size:11px;font-weight:900;letter-spacing:.14em}.customhouse-creator-content__section-heading h2{margin:0;font-size:clamp(28px,3vw,44px);letter-spacing:-.05em}.customhouse-creator-content__featured{display:flex;gap:12px;overflow:auto;padding:0 0 10px;scroll-snap-type:x proximity}.customhouse-creator-content__creator{display:grid;grid-template-columns:68px minmax(120px,1fr);grid-template-rows:auto auto;gap:10px 13px;min-width:285px;max-width:330px;flex:1 0 285px;border:1px solid var(--cc-line);border-radius:10px;background:linear-gradient(145deg,var(--cc-panel-2),#0b0c0f);padding:14px;scroll-snap-align:start}.customhouse-creator-content__creator-media{grid-row:1/3;width:68px;height:68px;overflow:hidden;border:2px solid var(--cc-purple);border-radius:50%;background:#20152d;text-decoration:none}.customhouse-creator-content__creator-media img{width:100%;height:100%;object-fit:cover}.customhouse-creator-content__creator-media span{display:grid;width:100%;height:100%;place-items:center;color:var(--cc-lime);font-size:20px;font-weight:900}.customhouse-creator-content__creator-copy{min-width:0}.customhouse-creator-content__creator-copy strong,.customhouse-creator-content__creator-copy small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.customhouse-creator-content__creator-copy small,.customhouse-creator-content__creator-copy p{color:var(--cc-muted);font-size:10px}.customhouse-creator-content__creator-copy p{margin:5px 0 0}.customhouse-creator-content__creator-action{justify-self:start;color:var(--cc-lime);font-size:10px;font-weight:900;text-decoration:none}.customhouse-creator-content__empty-inline{color:var(--cc-muted)}.customhouse-creator-content__toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:38px 0 14px}.customhouse-creator-content__toolbar-left{display:flex;align-items:center;gap:12px}.customhouse-creator-content__toolbar button,.customhouse-creator-content__toolbar select{height:42px;border:1px solid var(--cc-line);border-radius:6px;background:var(--cc-panel);color:var(--cc-text);padding:0 14px;font-size:11px;font-weight:800}.customhouse-creator-content__filter-open{display:block;cursor:pointer}.customhouse-creator-content__active-filters{display:flex;gap:7px;flex-wrap:wrap}.customhouse-creator-content__active-filters button{height:30px;border-color:rgba(135,44,255,.7);color:#d8c2ff}.customhouse-creator-content__results{display:block}.customhouse-creator-content__results.is-filter-open{display:grid;grid-template-columns:250px minmax(0,1fr);gap:20px}.customhouse-creator-content__filters{position:sticky;top:18px;align-self:start;border:1px solid var(--cc-line);border-radius:8px;background:var(--cc-panel);padding:18px}.customhouse-creator-content__filter-head{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--cc-line);padding:0 0 14px}.customhouse-creator-content__filter-head h3{margin:0;font-size:15px}.customhouse-creator-content__filter-head button{border:0;background:none;color:var(--cc-lime);font-size:10px;font-weight:800;cursor:pointer}.customhouse-creator-content__filter-close{display:none}.customhouse-creator-content__filter-group{display:grid;gap:9px;margin:0;padding:17px 0;border:0;border-bottom:1px solid var(--cc-line)}.customhouse-creator-content__filter-group legend{padding:0 0 4px;font-size:11px;font-weight:900;text-transform:uppercase}.customhouse-creator-content__filter-group>label{display:flex;align-items:center;gap:8px;color:#d3d4da;font-size:11px}.customhouse-creator-content__filter-group input[type=checkbox]{width:16px;height:16px;accent-color:var(--cc-purple)}.customhouse-creator-content__filter-group--price>div{display:grid;grid-template-columns:1fr 1fr;gap:8px}.customhouse-creator-content__filter-group--price label{display:grid;gap:5px;color:var(--cc-muted);font-size:9px}.customhouse-creator-content__filter-group--price input{min-width:0;width:100%;height:36px;border:1px solid var(--cc-line);border-radius:4px;background:#08090b;color:var(--cc-text);padding:0 8px}.customhouse-creator-content__filter-group--price small{color:var(--cc-muted)}.customhouse-creator-content__grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:13px}.customhouse-creator-content__product{min-width:0;overflow:hidden;border:1px solid var(--cc-line);border-radius:8px;background:var(--cc-panel)}.customhouse-creator-content__product[hidden]{display:none}.customhouse-creator-content__product-media{position:relative;display:block;aspect-ratio:1/1;overflow:hidden;background:radial-gradient(circle at 50% 40%,#292b32,#0c0d10 72%)}.customhouse-creator-content__product-media img{width:100%;height:100%;object-fit:contain;transition:transform .25s ease}.customhouse-creator-content__product:hover .customhouse-creator-content__product-media img{transform:scale(1.025)}.customhouse-creator-content__product-media>span{display:grid;width:100%;height:100%;place-items:center;color:#2c2e36;font-size:70px;font-weight:950}.customhouse-creator-content__product-media em{position:absolute;left:10px;top:10px;border-radius:4px;background:#07080a;color:#fff;padding:6px 8px;font-size:9px;font-style:normal;font-weight:900}.customhouse-creator-content__product-body{display:grid;gap:9px;padding:12px}.customhouse-creator-content__product-creator{display:flex;align-items:center;gap:8px;text-decoration:none}.customhouse-creator-content__mini-avatar{display:grid;width:28px;height:28px;flex:0 0 28px;place-items:center;overflow:hidden;border:1px solid var(--cc-purple);border-radius:50%;background:#211431;color:var(--cc-lime);font-size:10px;font-weight:900}.customhouse-creator-content__mini-avatar img{width:100%;height:100%;object-fit:cover}.customhouse-creator-content__product-creator small,.customhouse-creator-content__product-creator strong{display:block}.customhouse-creator-content__product-creator small{color:var(--cc-muted);font-size:8px}.customhouse-creator-content__product-creator strong{font-size:10px}.customhouse-creator-content__product h3{min-height:34px;margin:0;font-size:13px;line-height:1.3}.customhouse-creator-content__product h3 a{text-decoration:none}.customhouse-creator-content__product-type{margin:0;color:var(--cc-muted);font-size:9px}.customhouse-creator-content__price{color:var(--cc-lime);font-size:13px}.customhouse-creator-content__buy{display:grid;min-height:37px;place-items:center;border:1px solid var(--cc-purple);border-radius:4px;color:#fff;font-size:10px;font-weight:900;text-decoration:none}.customhouse-creator-content__buy:hover{background:var(--cc-purple)}.customhouse-creator-content__empty{display:none;min-height:280px;place-items:center;border:1px dashed var(--cc-line);color:var(--cc-muted);text-align:center}.customhouse-creator-content__empty.is-visible{display:grid}.customhouse-creator-content__pagination{display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;gap:10px;align-items:center;margin:28px 0 0;padding:13px;border:1px solid var(--cc-line);border-radius:10px;background:linear-gradient(135deg,#101116,#0b0c0f);box-shadow:0 14px 36px rgba(0,0,0,.2)}.customhouse-creator-content__pagination button{display:grid;min-width:42px;height:42px;place-items:center;border:1px solid var(--cc-line);border-radius:7px;background:#17181d;color:var(--cc-text);padding:0 14px;font-size:10px;font-weight:900;letter-spacing:.04em;cursor:pointer}.customhouse-creator-content__pagination button:hover:not(:disabled){border-color:var(--cc-purple);background:#211431}.customhouse-creator-content__pagination button:focus-visible{outline:2px solid var(--cc-lime);outline-offset:2px}.customhouse-creator-content__pagination button:disabled{cursor:not-allowed;opacity:.38}.customhouse-creator-content__pagination-pages{display:flex;justify-content:center;gap:7px;min-width:0}.customhouse-creator-content__pagination-pages button{padding:0}.customhouse-creator-content__pagination-pages button[aria-current=page]{border-color:var(--cc-purple);background:var(--cc-purple);box-shadow:0 0 0 2px rgba(135,44,255,.18);color:#fff}.customhouse-creator-content__pagination-ellipsis{display:grid;width:24px;height:42px;place-items:center;color:var(--cc-muted);font-weight:900}.customhouse-creator-content__pagination-status{color:var(--cc-muted);font-size:9px;font-weight:900;letter-spacing:.08em;white-space:nowrap}.customhouse-creator-content__pagination[aria-busy=true]{opacity:.68}.customhouse-creator-content__drawer-overlay{display:none}
          .customhouse-creator-content__filter-open{display:none}.customhouse-creator-content__results,.customhouse-creator-content__results.is-filter-open{display:grid;grid-template-columns:250px minmax(0,1fr);gap:20px}.customhouse-creator-content__filter-group{display:block}.customhouse-creator-content__filter-group summary{position:relative;display:flex;align-items:center;justify-content:space-between;min-height:42px;padding:0 24px 0 0;list-style:none;cursor:pointer;font-size:11px;font-weight:900;text-transform:uppercase}.customhouse-creator-content__filter-group summary::-webkit-details-marker{display:none}.customhouse-creator-content__filter-group summary::after{position:absolute;right:3px;top:50%;width:7px;height:7px;border-right:2px solid var(--cc-muted);border-bottom:2px solid var(--cc-muted);content:"";transform:translateY(-65%) rotate(45deg);transition:transform .18s ease,border-color .18s ease}.customhouse-creator-content__filter-group[open] summary::after{border-color:var(--cc-lime);transform:translateY(-35%) rotate(225deg)}.customhouse-creator-content__filter-group summary:focus-visible{outline:2px solid var(--cc-lime);outline-offset:3px}.customhouse-creator-content__filter-options{display:grid;gap:9px;padding:4px 0 8px}.customhouse-creator-content__filter-options>label{display:flex;align-items:center;gap:8px;color:#d3d4da;font-size:11px}.customhouse-creator-content__filter-group--price>.customhouse-creator-content__filter-options{grid-template-columns:1fr}.customhouse-creator-content__filter-group--price>.customhouse-creator-content__filter-options>div{display:grid;grid-template-columns:1fr 1fr;gap:8px}
          .customhouse-creator-content__filter-group:not([open])>.customhouse-creator-content__filter-options{display:none}
          .customhouse-creator-content__filter-tools[hidden],.customhouse-creator-content__filter-pagination[hidden],.customhouse-creator-content__filter-no-results[hidden]{display:none}.customhouse-creator-content__filter-search{position:relative}.customhouse-creator-content__filter-search input{width:100%;height:34px;border:1px solid var(--cc-line);border-radius:5px;outline:0;background:#08090b;color:var(--cc-text);padding:0 32px 0 10px;font-size:10px;font-weight:700}.customhouse-creator-content__filter-search input:focus{border-color:var(--cc-purple);box-shadow:0 0 0 2px rgba(135,44,255,.16)}.customhouse-creator-content__filter-search input::placeholder{color:var(--cc-muted)}.customhouse-creator-content__filter-search span{position:absolute;right:10px;top:50%;color:var(--cc-lime);font-size:16px;transform:translateY(-50%);pointer-events:none}.customhouse-creator-content__filter-option-list{display:grid;gap:9px}.customhouse-creator-content__filter-option-list>label{display:flex;align-items:center;gap:8px;color:#d3d4da;font-size:11px}.customhouse-creator-content__filter-option-list>label[hidden]{display:none}.customhouse-creator-content__filter-no-results{margin:2px 0;color:var(--cc-muted);font-size:10px}.customhouse-creator-content__filter-pagination{display:grid;grid-template-columns:30px 1fr 30px;gap:7px;align-items:center;padding-top:3px}.customhouse-creator-content__filter-pagination button{display:grid;width:30px;height:30px;place-items:center;border:1px solid var(--cc-line);border-radius:5px;background:#17181d;color:var(--cc-text);padding:0;cursor:pointer}.customhouse-creator-content__filter-pagination button:hover:not(:disabled){border-color:var(--cc-purple);color:var(--cc-lime)}.customhouse-creator-content__filter-pagination button:focus-visible{outline:2px solid var(--cc-lime);outline-offset:2px}.customhouse-creator-content__filter-pagination button:disabled{cursor:not-allowed;opacity:.35}.customhouse-creator-content__filter-pagination span{text-align:center;color:var(--cc-muted);font-size:9px;font-weight:900;letter-spacing:.08em}
          .customhouse-creator-content__product-tags{display:flex;flex-wrap:wrap;gap:5px}.customhouse-creator-content__product-tags span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;border:1px solid rgba(183,255,0,.32);border-radius:999px;padding:3px 7px;color:var(--cc-lime);font-size:8px;font-weight:800}
          .customhouse-creator-content__featured-carousel{display:grid;grid-template-columns:42px minmax(0,1fr) 42px;gap:10px;align-items:center}.customhouse-creator-content__featured{scrollbar-width:none;padding-bottom:0}.customhouse-creator-content__featured::-webkit-scrollbar{display:none}.customhouse-creator-content__featured-arrow{display:grid;width:42px;height:42px;place-items:center;border:1px solid var(--cc-line);border-radius:50%;background:var(--cc-panel);color:var(--cc-text);font-size:20px;line-height:1;cursor:pointer;transition:border-color .18s ease,background .18s ease,color .18s ease,opacity .18s ease}.customhouse-creator-content__featured-arrow:hover:not(:disabled){border-color:var(--cc-purple);background:#211431;color:var(--cc-lime)}.customhouse-creator-content__featured-arrow:focus-visible{outline:2px solid var(--cc-lime);outline-offset:3px}.customhouse-creator-content__featured-arrow:disabled{cursor:not-allowed;opacity:.32}.customhouse-creator-content__pagination>[data-creator-content-page-prev],.customhouse-creator-content__pagination>[data-creator-content-page-next]{display:inline-flex;align-items:center;justify-content:center;gap:7px;white-space:nowrap}.customhouse-creator-content__pagination>[data-creator-content-page-prev] span,.customhouse-creator-content__pagination>[data-creator-content-page-next] span{display:inline-block;line-height:1}
          @media(max-width:1279px){.customhouse-creator-content__container{width:min(1120px,calc(100% - 36px))}.customhouse-creator-content__hero{grid-template-columns:1fr .8fr}.customhouse-creator-content__hero-copy{padding:42px}.customhouse-creator-content__benefits{grid-template-columns:repeat(2,1fr)}.customhouse-creator-content__benefit:nth-child(2){border-right:0}.customhouse-creator-content__benefit:nth-child(-n+2){border-bottom:1px solid var(--cc-line)}.customhouse-creator-content__grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
          @media(max-width:900px){.customhouse-creator-content__hero{grid-template-columns:1fr minmax(260px,.62fr)}.customhouse-creator-content__results{grid-template-columns:1fr}.customhouse-creator-content__filter-open{display:block}.customhouse-creator-content__filters{position:fixed;z-index:1001;top:0;right:0;width:min(390px,92vw);height:100dvh;overflow:auto;border-radius:0;transform:translateX(105%);transition:transform .2s ease}.customhouse-creator-content__filters.is-open{transform:translateX(0)}.customhouse-creator-content__filter-close{display:block}.customhouse-creator-content__drawer-overlay{position:fixed;z-index:1000;inset:0;display:none;border:0;background:rgba(0,0,0,.72)}.customhouse-creator-content__drawer-overlay.is-open{display:block}.customhouse-creator-content__grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
          @media(max-width:767px){.customhouse-creator-content__container{width:min(100% - 24px,620px)}.customhouse-creator-content__breadcrumb{padding-top:14px}.customhouse-creator-content__hero{display:block;min-height:0}.customhouse-creator-content__hero-copy{padding:34px 24px 28px}.customhouse-creator-content__hero h1{font-size:clamp(48px,17vw,72px)}.customhouse-creator-content__hero-copy>p:last-child{font-size:13px}.customhouse-creator-content__hero-art,.customhouse-creator-content__hero-art img{min-height:250px}.customhouse-creator-content__benefits{grid-template-columns:1fr 1fr}.customhouse-creator-content__benefit{grid-template-columns:28px 1fr;min-height:74px;padding:10px}.customhouse-creator-content__benefit b{font-size:18px}.customhouse-creator-content__discovery{padding:26px 0 58px}.customhouse-creator-content__search input{height:52px;font-size:12px}.customhouse-creator-content__section-heading{margin-top:30px}.customhouse-creator-content__section-heading h2{font-size:30px}.customhouse-creator-content__creator{min-width:250px;flex-basis:250px}.customhouse-creator-content__toolbar{align-items:stretch;flex-direction:column}.customhouse-creator-content__toolbar-left{justify-content:space-between}.customhouse-creator-content__toolbar select{width:100%}.customhouse-creator-content__active-filters:empty{display:none}.customhouse-creator-content__grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.customhouse-creator-content__product-body{padding:10px}.customhouse-creator-content__product h3{font-size:11px}.customhouse-creator-content__product-creator small{display:none}.customhouse-creator-content__buy{font-size:9px}.customhouse-creator-content__price{font-size:11px}}
          @media(max-width:767px){.customhouse-creator-content__hero h1{font-size:clamp(44px,15vw,72px)}.customhouse-creator-content__featured-carousel{grid-template-columns:36px minmax(0,1fr) 36px;gap:7px}.customhouse-creator-content__featured-arrow{width:36px;height:36px;font-size:17px}}
          @media(max-width:767px){.customhouse-creator-content__pagination{grid-template-columns:44px minmax(0,1fr) 44px;gap:8px;margin-top:20px;padding:8px;border-color:rgba(135,44,255,.42);border-radius:14px;background:linear-gradient(135deg,#15121c,#0b0c10);box-shadow:0 12px 28px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.04)}.customhouse-creator-content__pagination-pages{grid-column:1/-1;grid-row:2;justify-content:center;max-width:100%;overflow:auto;margin:0 auto;padding:2px;scrollbar-width:none}.customhouse-creator-content__pagination-pages.is-single-page{display:none}.customhouse-creator-content__pagination-pages::-webkit-scrollbar{display:none}.customhouse-creator-content__pagination-pages button{min-width:36px;width:36px;height:36px;border-radius:10px;font-size:10px}.customhouse-creator-content__pagination>[data-creator-content-page-prev]{grid-column:1;grid-row:1}.customhouse-creator-content__pagination-status{display:flex;grid-column:2;grid-row:1;align-items:center;justify-content:center;min-width:0;height:44px;border:1px solid rgba(255,255,255,.08);border-radius:11px;background:#0e0f13;color:#d7d8de;padding:0 10px;font-size:10px;letter-spacing:.06em;text-align:center}.customhouse-creator-content__pagination>[data-creator-content-page-next]{grid-column:3;grid-row:1}.customhouse-creator-content__pagination>[data-creator-content-page-prev],.customhouse-creator-content__pagination>[data-creator-content-page-next]{min-width:44px;width:44px;height:44px;border-color:rgba(135,44,255,.5);border-radius:11px;background:linear-gradient(145deg,#211431,#15121c);padding:0;font-size:0}.customhouse-creator-content__pagination>[data-creator-content-page-prev] span,.customhouse-creator-content__pagination>[data-creator-content-page-next] span{color:var(--cc-lime);font-size:18px;line-height:1}.customhouse-creator-content__pagination>[data-creator-content-page-prev]:hover:not(:disabled),.customhouse-creator-content__pagination>[data-creator-content-page-next]:hover:not(:disabled){border-color:var(--cc-lime);background:linear-gradient(145deg,var(--cc-purple),#28173d)}.customhouse-creator-content__pagination>[data-creator-content-page-prev]:disabled,.customhouse-creator-content__pagination>[data-creator-content-page-next]:disabled{border-color:var(--cc-line);background:#121318;opacity:.42}}
          @media(max-width:390px){.customhouse-creator-content__container{width:calc(100% - 18px)}.customhouse-creator-content__hero-copy{padding-left:18px;padding-right:18px}.customhouse-creator-content__benefit strong{font-size:10px}.customhouse-creator-content__benefit small{font-size:8px}.customhouse-creator-content__mini-avatar{display:none}}
          .customhouse-creator-content__active-filters{max-width:100%}.customhouse-creator-content__active-filters button{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:36px;height:auto;max-width:100%;border:1px solid rgba(135,44,255,.82);border-radius:999px;background:linear-gradient(135deg,var(--cc-purple),#211431);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 7px 18px rgba(135,44,255,.16);color:#fff;padding:7px 13px;white-space:normal;overflow-wrap:anywhere;font-size:10px;font-weight:900;line-height:1.2;letter-spacing:.05em;text-align:left;text-transform:uppercase;cursor:pointer;transition:border-color .18s ease,background .18s ease,box-shadow .18s ease,transform .18s ease}.customhouse-creator-content__active-filters button::after{flex:0 0 auto;content:"×";color:var(--cc-lime);font-size:14px;font-weight:950;line-height:1}.customhouse-creator-content__active-filters button:hover{border-color:var(--cc-lime);background:linear-gradient(135deg,#6f22d5,#251638);box-shadow:0 0 0 2px rgba(183,255,0,.08),0 9px 22px rgba(135,44,255,.24);transform:translateY(-1px)}.customhouse-creator-content__active-filters button:focus-visible{outline:2px solid var(--cc-lime);outline-offset:3px}
          .customhouse-creator-content__filter-options>label,.customhouse-creator-content__filter-option-list>label{display:flex;align-items:center;gap:9px;min-height:36px;border:1px solid transparent;border-radius:6px;color:#d3d4da;padding:7px 8px;font-size:11px;line-height:1.3;cursor:pointer;transition:border-color .18s ease,background .18s ease,color .18s ease}.customhouse-creator-content__filter-options>label:hover,.customhouse-creator-content__filter-option-list>label:hover{border-color:rgba(135,44,255,.34);background:rgba(135,44,255,.1);color:#fff}.customhouse-creator-content__filter-options>label:focus-within,.customhouse-creator-content__filter-option-list>label:focus-within{outline:2px solid var(--cc-lime);outline-offset:2px;background:rgba(183,255,0,.05);color:#fff}.customhouse-creator-content__filter-group input[type=checkbox]{appearance:none;display:grid;width:18px;height:18px;flex:0 0 18px;place-items:center;margin:0;border:1px solid #747682;border-radius:4px;outline:0;background:#08090b;cursor:pointer;transition:border-color .18s ease,background .18s ease,box-shadow .18s ease}.customhouse-creator-content__filter-group input[type=checkbox]:checked{border-color:var(--cc-lime);background:var(--cc-purple);box-shadow:0 0 0 2px rgba(135,44,255,.22)}.customhouse-creator-content__filter-group input[type=checkbox]:checked::after{width:8px;height:4px;border-left:2px solid var(--cc-lime);border-bottom:2px solid var(--cc-lime);content:"";transform:translateY(-1px) rotate(-45deg)}.customhouse-creator-content__filter-group input[type=checkbox]:disabled{cursor:not-allowed;opacity:.45}
          .customhouse-creator-content__hero{height:420px;min-height:0;}.customhouse-creator-content__hero-art{height:100%;min-height:0;}.customhouse-creator-content__hero-art img{min-height:0;}
          @media(max-width:767px){.customhouse-creator-content__hero{display:block;height:auto;min-height:0}.customhouse-creator-content__hero-art{height:auto}.customhouse-creator-content__hero-art img{min-height:250px}}
          @media(prefers-reduced-motion:reduce){.customhouse-creator-content__active-filters button,.customhouse-creator-content__filter-options>label,.customhouse-creator-content__filter-option-list>label,.customhouse-creator-content__filter-group input[type=checkbox]{transition:none}}
        </style>
      </head>
      <body>
        <main class="customhouse-creator-content-page" data-customhouse data-creator-content-root data-next-offset="${escapeHtml(String(input.nextOffset ?? ""))}">
          <div class="customhouse-creator-content__container">
            <nav class="customhouse-creator-content__breadcrumb" aria-label="${escapeHtml(copy.breadcrumbs)}"><a href="${escapeHtml(urlWithLocale("/", locale))}">${escapeHtml(copy.home).toUpperCase()}</a><span>›</span><a href="${escapeHtml(urlWithLocale("/pages/collections", locale))}">${escapeHtml(copy.collections).toUpperCase()}</a><span>›</span><span>CREATOR COMMUNITY</span></nav>
            <section class="customhouse-creator-content__hero">
              <div class="customhouse-creator-content__hero-copy">
                <p class="customhouse-creator-content__eyebrow">${escapeHtml(copy.fromCommunity)}</p>
                <h1>CREATOR <span>COMMUNITY</span></h1>
                <p>${escapeHtml(copy.heroDescription)}</p>
              </div>
              <div class="customhouse-creator-content__hero-art" aria-hidden="true"><img src="${escapeHtml(heroImageUrl)}" alt="" width="1254" height="1254" loading="eager" fetchpriority="high"></div>
            </section>
            <section class="customhouse-creator-content__benefits" aria-label="${escapeHtml(copy.benefits)}">
              <div class="customhouse-creator-content__benefit"><b>◇</b><span><strong>${escapeHtml(copy.moreThanMerch)}</strong><small>${escapeHtml(copy.moreThanMerchText)}</small></span></div>
              <div class="customhouse-creator-content__benefit"><b>◎</b><span><strong>${escapeHtml(copy.discoverCreators)}</strong><small>${escapeHtml(copy.discoverCreatorsText)}</small></span></div>
              <div class="customhouse-creator-content__benefit"><b>✦</b><span><strong>${escapeHtml(copy.limitedDrops)}</strong><small>${escapeHtml(copy.limitedDropsText)}</small></span></div>
              <div class="customhouse-creator-content__benefit"><b>▱</b><span><strong>${escapeHtml(copy.fastShipping)}</strong><small>${escapeHtml(copy.fastShippingText)}</small></span></div>
            </section>
            <div class="customhouse-creator-content__discovery">
              <label class="customhouse-creator-content__search">
                <input type="search" aria-label="${escapeHtml(copy.searchProducts)}" placeholder="${escapeHtml(copy.searchProducts)}…" autocomplete="off" data-creator-content-search>
                <span aria-hidden="true">⌕</span>
              </label>
              <div class="customhouse-creator-content__chips" aria-label="${escapeHtml(copy.interests)}">${categoryChips}</div>
              <div class="customhouse-creator-content__section-heading"><div><p>${escapeHtml(copy.discoverCommunity)}</p><h2>${escapeHtml(copy.featuredCreators)}</h2></div></div>
              <div class="customhouse-creator-content__featured-carousel">
                <button class="customhouse-creator-content__featured-arrow" type="button" data-creator-content-featured-prev aria-label="${escapeHtml(copy.previousFeatured)}" disabled><span aria-hidden="true">←</span></button>
                <section class="customhouse-creator-content__featured" aria-label="${escapeHtml(copy.featuredCreators)}" data-creator-content-featured-track>${featuredCreators}</section>
                <button class="customhouse-creator-content__featured-arrow" type="button" data-creator-content-featured-next aria-label="${escapeHtml(copy.nextFeatured)}"><span aria-hidden="true">→</span></button>
              </div>
              <div class="customhouse-creator-content__toolbar">
                <div class="customhouse-creator-content__toolbar-left"><button class="customhouse-creator-content__filter-open" type="button" data-creator-content-filter-open aria-controls="CreatorContentFilters" aria-expanded="false">${escapeHtml(copy.filter)}</button><strong><span data-creator-content-count>${input.products.length}</span> ${escapeHtml(copy.products)}</strong></div>
                <label><span class="visually-hidden">${escapeHtml(copy.sortProducts)}</span><select data-creator-content-sort><option value="newest">${escapeHtml(copy.newest)}</option><option value="price-asc">${escapeHtml(copy.priceLowHigh)}</option><option value="price-desc">${escapeHtml(copy.priceHighLow)}</option></select></label>
              </div>
              <div class="customhouse-creator-content__active-filters" data-creator-content-active-filters></div>
              <div class="customhouse-creator-content__results">
                <aside id="CreatorContentFilters" class="customhouse-creator-content__filters" data-creator-content-filter-drawer aria-label="${escapeHtml(copy.productFilters)}" aria-hidden="true" inert>
                  <div class="customhouse-creator-content__filter-head"><h3>${escapeHtml(copy.filter)}</h3><button type="button" data-creator-content-clear>${escapeHtml(copy.clearAll)}</button><button class="customhouse-creator-content__filter-close" type="button" data-creator-content-filter-close aria-label="${escapeHtml(copy.closeFilters)}">✕</button></div>
                  ${creatorFilters}${tagFilters}${productTypeFilters}${sizeFilters}${colorFilters}${priceFilter}${availabilityFilters}
                </aside>
                <div>
                  <div class="customhouse-creator-content__grid" data-creator-content-grid>${productCards}</div>
                  <div class="customhouse-creator-content__empty${input.products.length ? "" : " is-visible"}" data-creator-content-empty><p>${escapeHtml(copy.noProducts)}</p></div>
                  <nav class="customhouse-creator-content__pagination" data-creator-content-pagination aria-label="${escapeHtml(copy.productPages)}">
                    <button type="button" data-creator-content-page-prev disabled><span aria-hidden="true">←</span> ${escapeHtml(copy.previous)}</button>
                    <div class="customhouse-creator-content__pagination-pages is-single-page" data-creator-content-pages><button type="button" aria-current="page" data-creator-content-page="1">1</button></div>
                    <span class="customhouse-creator-content__pagination-status" data-creator-content-page-status aria-live="polite">${escapeHtml(copy.page)} 1 ${escapeHtml(copy.of)} 1</span>
                    <button type="button" data-creator-content-page-next disabled>${escapeHtml(copy.next)} <span aria-hidden="true">→</span></button>
                  </nav>
                </div>
              </div>
            </div>
          </div>
          <button class="customhouse-creator-content__drawer-overlay" type="button" data-creator-content-filter-close aria-label="${escapeHtml(copy.closeFilters)}"></button>
        </main>
        <script>
          (() => {
            const root = document.querySelector("[data-creator-content-root]");
            if (!root) return;
            const i18n = ${scriptJson(copy)};
            const search = root.querySelector("[data-creator-content-search]");
            let cards = Array.from(root.querySelectorAll("[data-creator-content-product]"));
            const grid = root.querySelector("[data-creator-content-grid]");
            const count = root.querySelector("[data-creator-content-count]");
            const empty = root.querySelector("[data-creator-content-empty]");
            const sort = root.querySelector("[data-creator-content-sort]");
            const pagination = root.querySelector("[data-creator-content-pagination]");
            const paginationPages = root.querySelector("[data-creator-content-pages]");
            const paginationStatus = root.querySelector("[data-creator-content-page-status]");
            const previousPage = root.querySelector("[data-creator-content-page-prev]");
            const nextPage = root.querySelector("[data-creator-content-page-next]");
            const featuredTrack = root.querySelector("[data-creator-content-featured-track]");
            const previousFeatured = root.querySelector("[data-creator-content-featured-prev]");
            const nextFeatured = root.querySelector("[data-creator-content-featured-next]");
            const drawer = root.querySelector("[data-creator-content-filter-drawer]");
            const overlay = root.querySelector(".customhouse-creator-content__drawer-overlay");
            const openButton = root.querySelector("[data-creator-content-filter-open]");
            const mobileFilters = window.matchMedia("(max-width:900px)");
            const activeFilters = root.querySelector("[data-creator-content-active-filters]");
            let activeCategory = "all";
            let serverHasMore = Boolean(root.dataset.nextOffset);
            let catalogLoadError = false;
            let currentPage = 1;
            const pageSize = 12;
            const filterOptionPageSize = 6;
            const paginationModel = ${creatorContentPaginationModel.toString()};
            const combinedMatch = ${creatorContentCombinedMatch.toString()};
            let timer = 0;
            let lastDrawerFocus = null;
            const syncFilterOptionGroup = (group, resetPage = false) => {
              const searchInput = group.querySelector("[data-creator-content-filter-search]");
              const options = Array.from(group.querySelectorAll("[data-creator-content-filter-option]"));
              const query = String(searchInput?.value || "").trim().toLocaleLowerCase();
              group.dataset.filterOptionQuery = query;
              const matching = options.filter((label) => String(label.dataset.creatorContentFilterLabel || label.innerText || "").toLocaleLowerCase().includes(query));
              const requestedPage = resetPage ? 1 : Number(group.dataset.filterOptionPage || "1");
              const model = paginationModel(matching.length, requestedPage, filterOptionPageSize);
              group.dataset.filterOptionPage = String(model.page);
              options.forEach((label) => { label.hidden = true; });
              matching.slice(model.start, model.end).forEach((label) => { label.hidden = false; });
              const tools = group.querySelector("[data-creator-content-filter-tools]");
              const pager = group.querySelector("[data-creator-content-filter-pagination]");
              const status = group.querySelector("[data-creator-content-filter-page-status]");
              const previous = group.querySelector("[data-creator-content-filter-page-prev]");
              const next = group.querySelector("[data-creator-content-filter-page-next]");
              const noResults = group.querySelector("[data-creator-content-filter-no-results]");
              if (tools) tools.hidden = options.length <= filterOptionPageSize && !query;
              if (pager) pager.hidden = matching.length === 0 || model.pageCount <= 1;
              if (status) status.textContent = model.page + " / " + model.pageCount;
              if (previous) previous.disabled = model.page <= 1;
              if (next) next.disabled = model.page >= model.pageCount;
              if (noResults) noResults.hidden = matching.length !== 0;
            };
            const syncAllFilterOptionGroups = () => {
              root.querySelectorAll("[data-creator-content-filter-option-group]").forEach((group) => syncFilterOptionGroup(group));
            };
            const bindFilterOptionGroup = (group) => {
              if (group.dataset.creatorContentOptionGroupBound === "true") return;
              group.dataset.creatorContentOptionGroupBound = "true";
              const searchInput = group.querySelector("[data-creator-content-filter-search]");
              searchInput?.addEventListener("input", () => {
                syncFilterOptionGroup(group, true);
                void ensureCompleteCatalog().then(() => syncFilterOptionGroup(group, true));
              });
              group.querySelector("[data-creator-content-filter-page-prev]")?.addEventListener("click", () => {
                group.dataset.filterOptionPage = String(Number(group.dataset.filterOptionPage || "1") - 1);
                syncFilterOptionGroup(group);
              });
              group.querySelector("[data-creator-content-filter-page-next]")?.addEventListener("click", () => {
                group.dataset.filterOptionPage = String(Number(group.dataset.filterOptionPage || "1") + 1);
                syncFilterOptionGroup(group);
              });
              group.addEventListener("toggle", () => {
                if (!group.open) return;
                syncFilterOptionGroup(group);
                void ensureCompleteCatalog().then(syncAllFilterOptionGroups);
              });
              syncFilterOptionGroup(group);
            };
            const syncFeaturedCarousel = () => {
              if (!featuredTrack) return;
              const maximumScroll = Math.max(0, featuredTrack.scrollWidth - featuredTrack.clientWidth);
              if (previousFeatured) previousFeatured.disabled = featuredTrack.scrollLeft <= 1;
              if (nextFeatured) nextFeatured.disabled = featuredTrack.scrollLeft >= maximumScroll - 1;
            };
            const scrollFeatured = (direction) => {
              if (!featuredTrack) return;
              featuredTrack.scrollBy({
                left: direction * Math.max(240, featuredTrack.clientWidth * 0.8),
                behavior: "smooth",
              });
            };
            const selected = (name) => Array.from(root.querySelectorAll('input[name="' + name + '"]:checked')).map((input) => input.value);
            const values = (card, key) => String(card.dataset[key] || "").split("||").filter(Boolean);
            const intersects = (selectedValues, cardValues) => !selectedValues.length || selectedValues.some((value) => cardValues.includes(value));
            const filterNames = ["creator", "tags", "productType", "size", "color", "availability"];
            const syncUrlState = (pushHistory = false) => {
              const params = new URLSearchParams(window.location.search);
              ["q", "tag", "category", "sort", "minPrice", "maxPrice", "page", ...filterNames].forEach((name) => params.delete(name));
              const query = String(search?.value || "").trim();
              if (query) params.set("q", query);
              if (activeCategory !== "all") params.set("tag", activeCategory);
              if (sort?.value && sort.value !== "newest") params.set("sort", sort.value);
              filterNames.forEach((name) => selected(name).forEach((value) => params.append(name, value)));
              const minPrice = root.querySelector("[data-creator-content-price-min]")?.value || "";
              const maxPrice = root.querySelector("[data-creator-content-price-max]")?.value || "";
              if (minPrice) params.set("minPrice", minPrice);
              if (maxPrice) params.set("maxPrice", maxPrice);
              if (currentPage > 1) params.set("page", String(currentPage));
              const nextUrl = window.location.pathname + (params.size ? "?" + params.toString() : "") + window.location.hash;
              if (pushHistory) window.history.pushState(null, "", nextUrl);
              else window.history.replaceState(null, "", nextUrl);
            };
            const restoreUrlState = () => {
              const params = new URLSearchParams(window.location.search);
              currentPage = Number(params.get("page") || "1");
              if (search) search.value = params.get("q") || "";
              activeCategory = String(params.get("tag") || params.get("category") || "all").toLocaleLowerCase();
              root.querySelectorAll("[data-creator-content-category]").forEach((chip) => {
                const active = String(chip.dataset.creatorContentCategory || "all").toLocaleLowerCase() === activeCategory;
                chip.classList.toggle("is-active", active);
                chip.setAttribute("aria-pressed", active ? "true" : "false");
              });
              filterNames.forEach((name) => {
                const activeValues = params.getAll(name);
                root.querySelectorAll('input[name="' + name + '"]').forEach((input) => { input.checked = activeValues.includes(input.value); });
              });
              if (sort) {
                const sortValue = params.get("sort") || "newest";
                sort.value = ["newest", "price-asc", "price-desc"].includes(sortValue) ? sortValue : "newest";
              }
              const minInput = root.querySelector("[data-creator-content-price-min]");
              const maxInput = root.querySelector("[data-creator-content-price-max]");
              if (minInput) minInput.value = params.get("minPrice") || "";
              if (maxInput) maxInput.value = params.get("maxPrice") || "";
              applyFilters({ resetPage: false });
            };
            const setDrawer = (open, restoreFocus = true) => {
              if (!drawer || !overlay) return;
              if (!mobileFilters.matches) {
                drawer.classList.remove("is-open");
                overlay.classList.remove("is-open");
                drawer.removeAttribute("aria-hidden");
                drawer.removeAttribute("aria-modal");
                drawer.removeAttribute("role");
                drawer.inert = false;
                openButton?.setAttribute("aria-expanded", "false");
                document.documentElement.style.overflow = "";
                return;
              }
              drawer.classList.toggle("is-open", open);
              overlay.classList.toggle("is-open", open);
              drawer.setAttribute("aria-hidden", open ? "false" : "true");
              drawer.setAttribute("role", "dialog");
              drawer.setAttribute("aria-modal", "true");
              drawer.inert = !open;
              openButton?.setAttribute("aria-expanded", open ? "true" : "false");
              document.documentElement.style.overflow = open ? "hidden" : "";
              if (open) {
                lastDrawerFocus = document.activeElement;
                drawer.querySelector("[data-creator-content-filter-close]")?.focus();
              } else if (restoreFocus && lastDrawerFocus instanceof HTMLElement) {
                lastDrawerFocus.focus();
                lastDrawerFocus = null;
              }
            };
            const renderActiveFilters = () => {
              if (!activeFilters) return;
              const labels = [];
              if (activeCategory !== "all") labels.push(activeCategory);
              root.querySelectorAll("[data-creator-content-filter]:checked").forEach((input) => labels.push(input.parentElement?.innerText.trim() || input.value));
              const min = root.querySelector("[data-creator-content-price-min]")?.value;
              const max = root.querySelector("[data-creator-content-price-max]")?.value;
              if (min) labels.push(i18n.min + " " + min);
              if (max) labels.push(i18n.max + " " + max);
              activeFilters.innerHTML = labels.map((label) => '<button type="button" data-creator-content-clear>' + String(label).replace(/[&<>"']/g, "") + '</button>').join("");
            };
            const visiblePageNumbers = (model) => {
              if (model.pageCount <= 7) return Array.from({ length: model.pageCount }, (_, index) => index + 1);
              const anchors = new Set([1, model.pageCount, model.page - 1, model.page, model.page + 1]);
              const pages = Array.from(anchors).filter((page) => page >= 1 && page <= model.pageCount).sort((left, right) => left - right);
              const result = [];
              pages.forEach((page, index) => {
                if (index && page - pages[index - 1] > 1) result.push(null);
                result.push(page);
              });
              return result;
            };
            const renderPagination = (model, total) => {
              currentPage = model.page;
              if (pagination) pagination.hidden = total === 0;
              if (previousPage) previousPage.disabled = model.page <= 1;
              if (nextPage) nextPage.disabled = model.page >= model.pageCount;
              if (paginationStatus) paginationStatus.textContent = (catalogLoadError ? i18n.incompleteCatalog + " · " : "") + i18n.page + " " + model.page + " " + i18n.of + " " + model.pageCount;
              if (!paginationPages) return;
              paginationPages.classList.toggle("is-single-page", model.pageCount <= 1);
              paginationPages.replaceChildren();
              visiblePageNumbers(model).forEach((page) => {
                if (page === null) {
                  const ellipsis = document.createElement("span");
                  ellipsis.className = "customhouse-creator-content__pagination-ellipsis";
                  ellipsis.setAttribute("aria-hidden", "true");
                  ellipsis.textContent = "…";
                  paginationPages.append(ellipsis);
                  return;
                }
                const button = document.createElement("button");
                button.type = "button";
                button.dataset.creatorContentPage = String(page);
                button.setAttribute("aria-label", i18n.page + " " + page);
                if (page === model.page) button.setAttribute("aria-current", "page");
                button.textContent = String(page);
                paginationPages.append(button);
              });
            };
            const applyFilters = ({ resetPage = true, pushHistory = false } = {}) => {
              const query = String(search?.value || "").trim().toLocaleLowerCase();
              const creators = selected("creator");
              const tags = selected("tags");
              const productTypes = selected("productType");
              const sizes = selected("size");
              const colors = selected("color");
              const availability = selected("availability");
              const minValue = root.querySelector("[data-creator-content-price-min]")?.value || "";
              const maxValue = root.querySelector("[data-creator-content-price-max]")?.value || "";
              const min = minValue ? Number(minValue) : Number.NaN;
              const max = maxValue ? Number(maxValue) : Number.NaN;
              const hasActiveFilters = activeCategory !== "all" || creators.length > 0 || tags.length > 0 || productTypes.length > 0 || sizes.length > 0 || colors.length > 0 || availability.length > 0 || Number.isFinite(min) || Number.isFinite(max);
              const matching = cards.filter((card) => {
                const categoryMatch = activeCategory === "all" || values(card, "tags").includes(activeCategory.toLocaleLowerCase());
                const available = card.dataset.available === "true";
                const availabilityMatch = !availability.length || (available && availability.includes("available")) || (!available && availability.includes("unavailable"));
                const searchMatch = !query || String(card.dataset.search || "").includes(query);
                const filterMatch = categoryMatch && intersects(creators, [card.dataset.creator || ""]) && intersects(tags, values(card, "tags")) && intersects(productTypes, [card.dataset.productType || ""]) && intersects(sizes, values(card, "sizes")) && intersects(colors, values(card, "colors")) && availabilityMatch && (!Number.isFinite(min) || Number(card.dataset.priceMax) >= min) && (!Number.isFinite(max) || Number(card.dataset.priceMin) <= max);
                return combinedMatch({ hasQuery: Boolean(query), hasActiveFilters, searchMatch, filterMatch });
              });
              matching.sort((left, right) => {
                if (sort?.value === "price-asc") return Number(left.dataset.priceMin) - Number(right.dataset.priceMin);
                if (sort?.value === "price-desc") return Number(right.dataset.priceMax) - Number(left.dataset.priceMax);
                return String(right.dataset.published || "").localeCompare(String(left.dataset.published || ""));
              });
              if (resetPage) currentPage = 1;
              const model = paginationModel(matching.length, currentPage, pageSize);
              cards.forEach((card) => { card.hidden = true; });
              matching.forEach((card) => { grid?.append(card); });
              matching.slice(model.start, model.end).forEach((card) => { card.hidden = false; });
              if (count) count.textContent = String(matching.length);
              empty?.classList.toggle("is-visible", matching.length === 0);
              renderPagination(model, matching.length);
              renderActiveFilters();
              syncUrlState(pushHistory);
            };
            const bindCategoryChip = (chip) => {
              if (chip.dataset.creatorContentBound === "true") return;
              chip.dataset.creatorContentBound = "true";
              chip.addEventListener("click", async () => {
                activeCategory = String(chip.dataset.creatorContentCategory || "all").toLocaleLowerCase();
                root.querySelectorAll("[data-creator-content-category]").forEach((item) => {
                  const active = item === chip;
                  item.classList.toggle("is-active", active);
                  item.setAttribute("aria-pressed", active ? "true" : "false");
                });
                applyFilters();
                await ensureCompleteCatalog();
                restoreUrlState();
              });
            };
            const bindFilterControl = (input) => {
              if (input.dataset.creatorContentBound === "true") return;
              input.dataset.creatorContentBound = "true";
              input.addEventListener("input", async () => {
                applyFilters();
                await ensureCompleteCatalog();
                restoreUrlState();
              });
            };
            root.querySelectorAll("[data-creator-content-category]").forEach(bindCategoryChip);
            root.querySelectorAll("[data-creator-content-filter], [data-creator-content-price-min], [data-creator-content-price-max]").forEach(bindFilterControl);
            let pageRequest = null;
            const loadNextPage = async (applyState = true) => {
              const nextOffset = root.dataset.nextOffset;
              if (!nextOffset) return false;
              if (pageRequest) return pageRequest;
              pagination?.setAttribute("aria-busy", "true");
              if (paginationStatus) paginationStatus.textContent = i18n.loadingProducts;
              pageRequest = (async () => {
                try {
                const pageUrl = new URL(window.location.href);
                pageUrl.searchParams.set("offset", nextOffset);
                const response = await fetch(pageUrl.toString(), { headers: { Accept: "text/html" } });
                if (!response.ok) throw new Error("Creator Content page request failed");
                const parsed = new DOMParser().parseFromString(await response.text(), "text/html");
                const parsedRoot = parsed.querySelector("[data-creator-content-root]");
                if (!parsedRoot) throw new Error("Creator Content page response was invalid");
                const knownProducts = new Set(cards.map((card) => card.dataset.productId));
                parsedRoot.querySelectorAll("[data-creator-content-product]").forEach((card) => {
                  if (knownProducts.has(card.dataset.productId)) return;
                  grid?.append(document.importNode(card, true));
                  knownProducts.add(card.dataset.productId);
                });
                const chipContainer = root.querySelector(".customhouse-creator-content__chips");
                parsedRoot.querySelectorAll("[data-creator-content-category]").forEach((chip) => {
                  const value = chip.dataset.creatorContentCategory;
                  const exists = Array.from(root.querySelectorAll("[data-creator-content-category]")).some((current) => current.dataset.creatorContentCategory === value);
                  if (!exists) chipContainer?.append(document.importNode(chip, true));
                });
                parsedRoot.querySelectorAll(".customhouse-creator-content__filter-group:not(.customhouse-creator-content__filter-group--price)").forEach((sourceGroup) => {
                  const title = sourceGroup.querySelector("[data-creator-content-filter-title]")?.textContent?.trim();
                  if (!title) return;
                  const targetGroup = Array.from(root.querySelectorAll(".customhouse-creator-content__filter-group")).find((group) => group.querySelector("[data-creator-content-filter-title]")?.textContent?.trim() === title);
                  if (!targetGroup) {
                    const priceGroup = drawer?.querySelector(".customhouse-creator-content__filter-group--price");
                    drawer?.insertBefore(document.importNode(sourceGroup, true), priceGroup || null);
                    return;
                  }
                  sourceGroup.querySelectorAll("[data-creator-content-filter]").forEach((sourceInput) => {
                    const exists = Array.from(targetGroup.querySelectorAll("[data-creator-content-filter]")).some((current) => current.name === sourceInput.name && current.value === sourceInput.value);
                    const label = sourceInput.closest("label");
                    if (!exists && label) targetGroup.querySelector("[data-creator-content-filter-option-list]")?.append(document.importNode(label, true));
                  });
                });
                const sourcePriceGroup = parsedRoot.querySelector(".customhouse-creator-content__filter-group--price");
                const targetPriceGroup = root.querySelector(".customhouse-creator-content__filter-group--price");
                if (sourcePriceGroup && !targetPriceGroup) {
                  drawer?.append(document.importNode(sourcePriceGroup, true));
                } else if (sourcePriceGroup && targetPriceGroup) {
                  const sourceMin = sourcePriceGroup.querySelector("[data-creator-content-price-min]");
                  const sourceMax = sourcePriceGroup.querySelector("[data-creator-content-price-max]");
                  const targetMin = targetPriceGroup.querySelector("[data-creator-content-price-min]");
                  const targetMax = targetPriceGroup.querySelector("[data-creator-content-price-max]");
                  if (sourceMin && sourceMax && targetMin && targetMax) {
                    const minimum = Math.min(Number(targetMin.min), Number(sourceMin.min));
                    const maximum = Math.max(Number(targetMax.max), Number(sourceMax.max));
                    targetMin.min = String(minimum);
                    targetMin.max = String(maximum);
                    targetMin.placeholder = String(minimum);
                    targetMax.min = String(minimum);
                    targetMax.max = String(maximum);
                    targetMax.placeholder = String(maximum);
                  }
                }
                cards = Array.from(root.querySelectorAll("[data-creator-content-product]"));
                root.querySelectorAll("[data-creator-content-category]").forEach(bindCategoryChip);
                root.querySelectorAll("[data-creator-content-filter], [data-creator-content-price-min], [data-creator-content-price-max]").forEach(bindFilterControl);
                root.querySelectorAll("[data-creator-content-filter-option-group]").forEach(bindFilterOptionGroup);
                syncAllFilterOptionGroups();
                root.dataset.nextOffset = parsedRoot.dataset.nextOffset || "";
                serverHasMore = Boolean(root.dataset.nextOffset);
                catalogLoadError = false;
                if (applyState) restoreUrlState();
                return true;
                } catch {
                  catalogLoadError = true;
                  if (paginationStatus) paginationStatus.textContent = i18n.moreUnavailable;
                  return false;
                } finally {
                  pagination?.removeAttribute("aria-busy");
                }
              })();
              try {
                return await pageRequest;
              } finally {
                pageRequest = null;
              }
            };
            const ensureCompleteCatalog = async () => {
              let pageCount = 0;
              while (serverHasMore && pageCount < 1000) {
                const loaded = await loadNextPage(false);
                if (!loaded) break;
                pageCount += 1;
              }
            };
            root.querySelectorAll("[data-creator-content-filter-option-group]").forEach(bindFilterOptionGroup);
            syncAllFilterOptionGroups();
            search?.addEventListener("input", () => {
              window.clearTimeout(timer);
              timer = window.setTimeout(async () => {
                applyFilters();
                await ensureCompleteCatalog();
                applyFilters();
              }, 180);
            });
            sort?.addEventListener("change", async () => {
              applyFilters();
              await ensureCompleteCatalog();
              restoreUrlState();
            });
            const showPage = (page) => {
              currentPage = page;
              applyFilters({ resetPage: false, pushHistory: true });
              grid?.scrollIntoView({ behavior: "smooth", block: "start" });
            };
            previousPage?.addEventListener("click", () => showPage(currentPage - 1));
            nextPage?.addEventListener("click", () => showPage(currentPage + 1));
            previousFeatured?.addEventListener("click", () => scrollFeatured(-1));
            nextFeatured?.addEventListener("click", () => scrollFeatured(1));
            featuredTrack?.addEventListener("scroll", syncFeaturedCarousel, { passive: true });
            window.addEventListener("resize", syncFeaturedCarousel);
            window.requestAnimationFrame(syncFeaturedCarousel);
            paginationPages?.addEventListener("click", (event) => {
              const button = event.target.closest("[data-creator-content-page]");
              if (!button) return;
              showPage(Number(button.dataset.creatorContentPage));
            });
            root.addEventListener("click", (event) => {
              if (!event.target.closest("[data-creator-content-clear]")) return;
              root.querySelectorAll("[data-creator-content-filter]").forEach((input) => { input.checked = false; });
              root.querySelectorAll("[data-creator-content-price-min], [data-creator-content-price-max]").forEach((input) => { input.value = ""; });
              root.querySelectorAll("[data-creator-content-filter-search]").forEach((input) => { input.value = ""; });
              root.querySelectorAll("[data-creator-content-filter-option-group]").forEach((group) => { group.dataset.filterOptionPage = "1"; });
              syncAllFilterOptionGroups();
              activeCategory = "all";
              root.querySelectorAll("[data-creator-content-category]").forEach((item, index) => { item.classList.toggle("is-active", index === 0); item.setAttribute("aria-pressed", index === 0 ? "true" : "false"); });
              applyFilters();
            });
            openButton?.addEventListener("click", () => setDrawer(true));
            root.querySelectorAll("[data-creator-content-filter-close]").forEach((button) => button.addEventListener("click", () => setDrawer(false)));
            document.addEventListener("keydown", (event) => {
              if (!mobileFilters.matches || !drawer?.classList.contains("is-open")) return;
              if (event.key === "Escape") {
                event.preventDefault();
                setDrawer(false);
                return;
              }
              if (event.key === "Tab") {
                const focusable = Array.from(drawer.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href]'));
                const first = focusable[0];
                const last = focusable[focusable.length - 1];
                if (event.shiftKey && document.activeElement === first) {
                  event.preventDefault();
                  last?.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                  event.preventDefault();
                  first?.focus();
                }
              }
            });
            const syncFilterBreakpoint = () => setDrawer(false, false);
            mobileFilters.addEventListener?.("change", syncFilterBreakpoint);
            syncFilterBreakpoint();
            const restoreCompleteUrlState = async () => {
              await ensureCompleteCatalog();
              restoreUrlState();
            };
            window.addEventListener("popstate", () => { void restoreCompleteUrlState(); });
            void restoreCompleteUrlState();
          })();
        </script>
      </body>
    </html>`);
}

export function collectionHtml(input: {
  collection: {
    publicHandle: string;
    displayName: string;
    bannerImageUrl?: string | null;
    bannerTitle?: string | null;
    bannerSubtitle?: string | null;
  };
  creator: {
    displayName: string;
    handle: string;
    portfolioUrl?: string | null;
    socialLinksJson?: string | null;
    primaryPlatform?: string | null;
    primaryProfileUrl?: string | null;
  };
  products: Array<{
    id: string;
    title: string;
    description: string | null;
    baseProductTitle: string;
    previewUrl: string | null;
    previewUrls?: string | null;
    publishedShopifyProductUrl?: string | null;
    baseProduct?: {
      priceRange: {
        minVariantPrice: { amount: string; currencyCode: string };
        maxVariantPrice: { amount: string; currencyCode: string };
      };
    };
  }>;
}, locale: AppLocale = "sv") {
  const copy = storefrontCopy(locale);
  const collectionName =
    input.collection.displayName?.trim() ||
    `${input.creator.displayName} Designs`;
  const heroTitle = input.collection.bannerTitle?.trim() || collectionName;
  const heroDescription =
    input.collection.bannerSubtitle?.trim() ||
    (locale === "en"
      ? `Explore every piece from ${input.creator.displayName}. Unique creator designs, ready to purchase.`
      : `Utforska alla produkter från ${input.creator.displayName}. Unika Creator-designer, redo att köpas.`);
  const heroImageUrl = publicImageUrl(input.collection.bannerImageUrl);
  const productCount = input.products.length;
  const collectionPath = urlWithLocale(
    getCreatorCollectionStorefrontUrl(input.collection) || "",
    locale,
  );
  const shareText = locale === "en"
    ? `Shop ${collectionName} on CustomHouse.`
    : `Upptäck ${collectionName} på CustomHouse.`;
  const shareTargets = collectionShareTargets(collectionPath, shareText);
  const productTypes = Array.from(
    new Set(
      input.products
        .map((product) => product.baseProductTitle.trim())
        .filter(Boolean),
    ),
  ).sort((a, b) => a.localeCompare(b, locale));
  const productTypeFilters = productTypes
    .map(
      (productType) =>
        `<button type="button" data-customhouse-product-type="${escapeHtml(productType)}" aria-pressed="false">${escapeHtml(productType)}</button>`,
    )
    .join("");
  const cards = input.products.length
    ? input.products
        .map((product, index) => {
          const price = product.baseProduct?.priceRange.minVariantPrice;
          const max = product.baseProduct?.priceRange.maxVariantPrice;
          const priceLabel = price
            ? price.amount === max?.amount
              ? formatMoney(price.amount, price.currencyCode)
              : `${formatMoney(price.amount, price.currencyCode)} - ${formatMoney(max?.amount || price.amount, price.currencyCode)}`
            : "";
          const href = urlWithLocale(
            getCreatorProductStorefrontUrl(input.collection, product) || "#",
            locale,
          );
          const preview = productPreviewImages(product)[0] || product.previewUrl;
          const priceValue = Number(price?.amount);
          return `<a class="customhouse-public-card" href="${href}" data-customhouse-product-card data-product-type="${escapeHtml(product.baseProductTitle)}" data-product-price="${Number.isFinite(priceValue) ? priceValue : 0}" data-original-index="${index}">
            <span class="customhouse-public-card-favorite material-symbols-outlined" aria-hidden="true">favorite</span>
            <span class="customhouse-public-card-media">
              ${
                preview
                  ? `<img src="${escapeHtml(preview)}" alt="${escapeHtml(product.title)}">`
                  : `<span aria-hidden="true"></span>`
              }
            </span>
            <span class="customhouse-public-card-body">
              <h3>${escapeHtml(product.title)}</h3>
              <p>${escapeHtml(product.baseProductTitle)}</p>
              ${priceLabel ? `<strong>${priceLabel}</strong>` : ""}
              <span class="customhouse-public-button">${copy.viewProduct}</span>
            </span>
          </a>`;
        })
        .join("")
    : `<div class="customhouse-public-empty"><strong>${copy.noProducts}</strong><p>${copy.collectionPreparing}</p></div>`;
  return html(`<!doctype html>
    <html lang="${locale}">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>${escapeHtml(input.collection.displayName)}</title>
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,600,0,0" rel="stylesheet">
        ${publicCss()}
      </head>
      <body>
        <main class="customhouse-public-page" data-customhouse>
          <header class="customhouse-public-hero${heroImageUrl ? " customhouse-public-hero--with-banner" : ""}"${heroBackgroundAttr(heroImageUrl)}>
            <div class="customhouse-public-hero-copy">
              <h1>${escapeHtml(heroTitle)}</h1>
              <p>${escapeHtml(heroDescription)}</p>
              ${socialLinksHtml(input.creator, copy.creatorSocialLinks)}
              <div class="customhouse-public-stats" aria-label="${copy.collectionSummary}">
                <span class="customhouse-public-stat">
                  <span class="customhouse-public-stat-icon material-symbols-outlined" aria-hidden="true">shopping_bag</span>
                  <span><strong>${productCount}</strong><span>${productCount === 1 ? copy.product : copy.products}</span></span>
                </span>
                <span class="customhouse-public-stat">
                  <span class="customhouse-public-stat-icon material-symbols-outlined" aria-hidden="true">groups</span>
                  <span><strong>1</strong><span>${copy.creator}</span></span>
                </span>
              </div>
              <div
                class="customhouse-public-share"
                data-customhouse-collection-share
                data-customhouse-share-url="${escapeHtml(collectionPath)}"
                data-customhouse-share-title="${escapeHtml(shareText)}"
              >
                <button class="customhouse-public-share-toggle" type="button" data-customhouse-share-toggle aria-expanded="false">
                  <span class="material-symbols-outlined" aria-hidden="true">ios_share</span>
                  ${copy.shareCollection}
                </button>
                <button class="customhouse-public-share-copy" type="button" data-customhouse-share-copy>${copy.copyLink}</button>
                <div class="customhouse-public-share-menu" data-customhouse-share-menu role="menu" hidden>
                  <a data-customhouse-share-platform="facebook" role="menuitem" href="${escapeHtml(shareTargets.facebook)}" target="_blank" rel="noopener noreferrer">Facebook</a>
                  <a data-customhouse-share-platform="x" role="menuitem" href="${escapeHtml(shareTargets.x)}" target="_blank" rel="noopener noreferrer">X / Twitter</a>
                  <a data-customhouse-share-platform="whatsapp" role="menuitem" href="${escapeHtml(shareTargets.whatsapp)}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
                  <a data-customhouse-share-platform="linkedin" role="menuitem" href="${escapeHtml(shareTargets.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                  <button type="button" data-customhouse-share-copy data-customhouse-share-instagram-copy role="menuitem">${copy.copyLink} ${copy.instagramCopy}</button>
                </div>
                <p class="customhouse-public-share-status" data-customhouse-share-status role="status" aria-live="polite"></p>
              </div>
            </div>
          </header>
          <section class="customhouse-public-services" aria-label="${copy.collectionFeatures}">
            <div class="customhouse-public-service"><span class="customhouse-public-service-icon material-symbols-outlined" aria-hidden="true">workspace_premium</span><span><strong>${copy.premiumQuality}</strong><span>${copy.premiumQualityText}</span></span></div>
            <div class="customhouse-public-service"><span class="customhouse-public-service-icon material-symbols-outlined" aria-hidden="true">public</span><span><strong>${copy.worldwideShipping}</strong><span>${copy.worldwideShippingText}</span></span></div>
            <div class="customhouse-public-service"><span class="customhouse-public-service-icon material-symbols-outlined" aria-hidden="true">crown</span><span><strong>${copy.creatorCollection}</strong><span>${copy.creatorCollectionText}</span></span></div>
            <div class="customhouse-public-service"><span class="customhouse-public-service-icon material-symbols-outlined" aria-hidden="true">edit</span><span><strong>${copy.customMade}</strong><span>${copy.customMadeText}</span></span></div>
          </section>
          <div class="customhouse-public-toolbar" aria-label="${copy.collectionControls}">
            <button class="customhouse-public-filter" type="button" data-customhouse-filter-toggle aria-controls="CustomHouseCollectionFilters" aria-expanded="false">
              <span class="material-symbols-outlined" aria-hidden="true">filter_alt</span>
              <span>${copy.filter}</span>
              <span class="customhouse-public-filter-count" data-customhouse-filter-count hidden>0</span>
            </button>
            <div class="customhouse-public-toolbar-right">
              <label class="customhouse-public-sort">
                <select data-customhouse-product-sort aria-label="${copy.collectionControls}">
                  <option value="relevant">${copy.mostRelevant}</option>
                  <option value="price-asc">${copy.priceLowHigh}</option>
                  <option value="price-desc">${copy.priceHighLow}</option>
                </select>
                <span class="material-symbols-outlined" aria-hidden="true">expand_more</span>
              </label>
              <div class="customhouse-public-view" aria-hidden="true"><span class="material-symbols-outlined">grid_view</span><span class="material-symbols-outlined">view_list</span></div>
            </div>
          </div>
          <section id="CustomHouseCollectionFilters" class="customhouse-public-filter-panel" data-customhouse-filter-panel aria-label="${copy.filter}" hidden>
            <div class="customhouse-public-filter-head"><strong>${copy.productType}</strong><button class="customhouse-public-filter-clear" type="button" data-customhouse-filter-clear>${copy.clearFilters}</button></div>
            <div class="customhouse-public-filter-options">
              <button type="button" data-customhouse-product-type="all" aria-pressed="true">${copy.allProducts}</button>
              ${productTypeFilters}
            </div>
          </section>
          <section class="customhouse-public-grid" data-customhouse-product-grid>${cards}<div class="customhouse-public-empty customhouse-public-empty--filtered" data-customhouse-filter-empty hidden>${copy.noMatchingProducts}</div></section>
        </main>
        <script>
          (() => {
            const shareRoot = document.querySelector("[data-customhouse-collection-share]");
            if (!shareRoot) return;
            const status = shareRoot.querySelector("[data-customhouse-share-status]");
            const toggle = shareRoot.querySelector("[data-customhouse-share-toggle]");
            const menu = shareRoot.querySelector("[data-customhouse-share-menu]");
            const sharePath = shareRoot.dataset.customhouseShareUrl || window.location.pathname;
            const shareUrl = new URL(sharePath, window.location.origin).href;
            const shareTitle = shareRoot.dataset.customhouseShareTitle || ${JSON.stringify(copy.shareFallback)};
            const targets = {
              facebook: "https://www.facebook.com/sharer/sharer.php?" + new URLSearchParams({ u: shareUrl }).toString(),
              x: "https://twitter.com/intent/tweet?" + new URLSearchParams({ url: shareUrl, text: shareTitle }).toString(),
              whatsapp: "https://wa.me/?" + new URLSearchParams({ text: shareTitle + " " + shareUrl }).toString(),
              linkedin: "https://www.linkedin.com/sharing/share-offsite/?" + new URLSearchParams({ url: shareUrl }).toString(),
            };
            shareRoot.querySelectorAll("[data-customhouse-share-platform]").forEach((link) => {
              link.href = targets[link.dataset.customhouseSharePlatform] || "#";
            });
            const setStatus = (text) => {
              if (!status) return;
              status.textContent = text || "";
              if (text) window.setTimeout(() => {
                if (status.textContent === text) status.textContent = "";
              }, 2400);
            };
            const copyLink = async () => {
              try {
                if (navigator.clipboard?.writeText) {
                  await navigator.clipboard.writeText(shareUrl);
                } else {
                  const field = document.createElement("textarea");
                  field.value = shareUrl;
                  field.setAttribute("readonly", "");
                  field.style.position = "fixed";
                  field.style.left = "-1000px";
                  document.body.append(field);
                  field.select();
                  document.execCommand("copy");
                  field.remove();
                }
                setStatus(${JSON.stringify(copy.linkCopied)});
              } catch {
                setStatus(${JSON.stringify(copy.copyManually)});
              }
            };
            shareRoot.querySelectorAll("[data-customhouse-share-copy]").forEach((button) => {
              button.addEventListener("click", copyLink);
            });
            toggle?.addEventListener("click", async () => {
              if (navigator.share && window.matchMedia("(max-width: 760px)").matches) {
                try {
                  await navigator.share({ title: ${JSON.stringify(copy.shareTitle)}, text: shareTitle, url: shareUrl });
                  return;
                } catch (error) {
                  if (error?.name === "AbortError") return;
                }
              }
              if (!menu) return;
              menu.hidden = !menu.hidden;
              toggle.setAttribute("aria-expanded", menu.hidden ? "false" : "true");
            });
            menu?.querySelectorAll("a").forEach((link) => {
              link.addEventListener("click", () => {
                menu.hidden = true;
                toggle?.setAttribute("aria-expanded", "false");
              });
            });
          })();
          (() => {
            const grid = document.querySelector("[data-customhouse-product-grid]");
            const cards = grid ? Array.from(grid.querySelectorAll("[data-customhouse-product-card]")) : [];
            if (!grid || !cards.length) return;
            const toggle = document.querySelector("[data-customhouse-filter-toggle]");
            const panel = document.querySelector("[data-customhouse-filter-panel]");
            const clear = document.querySelector("[data-customhouse-filter-clear]");
            const count = document.querySelector("[data-customhouse-filter-count]");
            const empty = grid.querySelector("[data-customhouse-filter-empty]");
            const sort = document.querySelector("[data-customhouse-product-sort]");
            const typeButtons = Array.from(document.querySelectorAll("[data-customhouse-product-type]"));
            let selectedType = "all";

            const setPanel = (open) => {
              if (!panel || !toggle) return;
              panel.hidden = !open;
              toggle.setAttribute("aria-expanded", open ? "true" : "false");
            };
            const compareCards = (left, right) => {
              if (sort?.value === "price-asc") {
                return Number(left.dataset.productPrice || 0) - Number(right.dataset.productPrice || 0);
              }
              if (sort?.value === "price-desc") {
                return Number(right.dataset.productPrice || 0) - Number(left.dataset.productPrice || 0);
              }
              return Number(left.dataset.originalIndex || 0) - Number(right.dataset.originalIndex || 0);
            };
            const updateProducts = () => {
              let visibleCount = 0;
              cards.sort(compareCards).forEach((card) => {
                const visible = selectedType === "all" || card.dataset.productType === selectedType;
                card.hidden = !visible;
                if (visible) visibleCount += 1;
                grid.insertBefore(card, empty || null);
              });
              typeButtons.forEach((button) => {
                button.setAttribute("aria-pressed", button.dataset.customhouseProductType === selectedType ? "true" : "false");
              });
              if (count) {
                count.hidden = selectedType === "all";
                count.textContent = selectedType === "all" ? "0" : "1";
              }
              if (empty) empty.hidden = visibleCount > 0;
            };

            toggle?.addEventListener("click", () => setPanel(panel?.hidden ?? true));
            clear?.addEventListener("click", () => {
              selectedType = "all";
              updateProducts();
            });
            typeButtons.forEach((button) => {
              button.addEventListener("click", () => {
                selectedType = button.dataset.customhouseProductType || "all";
                updateProducts();
                if (window.matchMedia("(max-width: 760px)").matches) setPanel(false);
              });
            });
            sort?.addEventListener("change", updateProducts);
            document.addEventListener("keydown", (event) => {
              if (event.key === "Escape") setPanel(false);
            });
            updateProducts();
          })();
        </script>
      </body>
    </html>`);
}

function productHtml(input: {
  id: string;
  title: string;
  description: string | null;
  seo?: CreatorProductSeo;
  creatorPricingMode?: string | null;
  baseProductTitle: string;
  previewUrl: string | null;
  previewUrls?: string | null;
  creator: { displayName: string; handle: string };
  collection: { publicHandle: string; displayName?: string };
  relatedProducts?: Array<{
    id: string;
    title: string;
    description?: string | null;
    baseProductTitle: string;
    previewUrl: string | null;
    previewUrls?: string | null;
    baseProduct?: {
      priceRange: {
        minVariantPrice: { amount: string; currencyCode: string };
        maxVariantPrice: { amount: string; currencyCode: string };
      };
    };
  }>;
  baseProduct?: {
    title: string;
    options: Array<{ name: string; values: string[] }>;
    variants: Array<{
      id: string;
      graphqlId: string;
      cartId: string;
      title: string;
      availableForSale: boolean;
      price: { amount: string; currencyCode: string };
      sku?: string | null;
      selectedOptions: Array<{ name: string; value: string }>;
    }>;
  };
  designVariantSelectionsJson: string;
  creatorSetup?: ReturnType<typeof creatorProductSetupFromRecord>;
  productionPricing?: {
    method: string | null;
    fixedColor: string;
    placementCount: number;
    surchargeMinor?: string;
    feeVariantId?: string | null;
    methods?: Array<{
      method: string;
      surchargeMinor: string;
      feeVariantId: string | null;
    }>;
  } | null;
}, locale: AppLocale = "sv") {
  const copy = storefrontCopy(locale);
  const seo = input.seo || creatorProductSeo({
    title: input.title,
    description: input.description,
    creatorName: input.creator.displayName,
    baseProductTitle: input.baseProductTitle,
  }, locale);
  const setup =
    input.creatorSetup ||
    creatorProductSetupFromRecord(
      input as unknown as Parameters<typeof creatorProductSetupFromRecord>[0],
    );
  const fixedColor = setup?.fixedColor || input.productionPricing?.fixedColor || "";
  const placementCount = setup?.placementCount || input.productionPricing?.placementCount || 1;
  const productionMethods =
    input.productionPricing?.methods?.length
      ? input.productionPricing.methods
      : input.productionPricing?.method
        ? [
            {
              method: input.productionPricing.method,
              surchargeMinor: input.productionPricing.surchargeMinor || "0",
              feeVariantId: input.productionPricing.feeVariantId || null,
            },
          ]
        : [];
  const fixedProductionMethod = setup?.productionMethod || input.productionPricing?.method || "";
  const fixedProductionMethods = productionMethods.filter(
    (method) => method.method === fixedProductionMethod,
  );
  const defaultProductionMethod = fixedProductionMethod;
  const priceAlreadyBaked = input.creatorPricingMode === "BAKED_IN_V1";
  const defaultProductionSurchargeMinor =
    priceAlreadyBaked
      ? 0n
      : BigInt(productionMethods.find((method) => method.method === defaultProductionMethod)?.surchargeMinor || "0") *
        BigInt(Math.max(1, placementCount));
  const allVariants = input.baseProduct?.variants || [];
  const variants = fixedColor
    ? allVariants.filter((variant) => {
        const color = variant.selectedOptions.find((option) =>
          /^(color|colour|farg|färg)$/i.test(option.name.trim()),
        )?.value;
        return !color || color.trim().toLowerCase() === fixedColor.trim().toLowerCase();
      })
    : allVariants;
  const firstAvailable = variants.find((variant) => variant.availableForSale) || variants[0] || null;
  const variantPriceLabel = (variant: typeof firstAvailable) => {
    if (!variant) return "";
    const baseMinor = BigInt(Math.round(Number(variant.price.amount || 0) * 100));
    return formatMinorAmount(baseMinor + defaultProductionSurchargeMinor, variant.price.currencyCode);
  };
  const optionControls = (input.baseProduct?.options || [])
    .filter((option) => {
      const optionName = option.name.toLowerCase();
      return !(
        optionName.includes("color") ||
        optionName.includes("colour") ||
        optionName.includes("farg") ||
        optionName.includes("production") ||
        optionName.includes("print")
      );
    })
    .map((option, index) => {
      const optionValues = [
        ...new Set(
          variants
            .map((variant) =>
              variant.selectedOptions.find((item) => item.name === option.name)?.value,
            )
            .filter((value): value is string => Boolean(value)),
        ),
      ];
      const selected =
        firstAvailable?.selectedOptions.find((item) => item.name === option.name)?.value ||
        optionValues[0] ||
        "";
      const values = optionValues
        .map(
          (value) =>
            `<option value="${escapeHtml(value)}"${value === selected ? " selected" : ""}>${escapeHtml(value)}</option>`,
        )
        .join("");
      const pills = optionValues
        .map((value) => {
          const active = value === selected;
          return `<button
            class="customhouse-option-pill${active ? " is-active" : ""}"
            type="button"
            data-customhouse-option-pill
            data-option-target="option-${index}"
            data-option-value="${escapeHtml(value)}"
            aria-pressed="${active ? "true" : "false"}"
          ><span>${escapeHtml(value)}</span></button>`;
        })
        .join("");
      return `<label class="customhouse-field">
        <span class="customhouse-option-header">
          <span>${escapeHtml(option.name)}:</span>
          <strong data-customhouse-option-current="option-${index}">${escapeHtml(selected)}</strong>
        </span>
        <select data-customhouse-option data-option-name="${escapeHtml(option.name)}" name="option-${index}" required>${values}</select>
        <span class="customhouse-option-pills" aria-label="${escapeHtml(option.name)} options">${pills}</span>
      </label>`;
    })
    .join("");
  const selectedSizeValue = firstAvailable?.selectedOptions.find((option) =>
    /^(size|storlek|storrelse|størrelse)$/i.test(option.name.trim()),
  )?.value;
  const normalizedSingleSize = String(selectedSizeValue || "").trim();
  const singleSizeLabel =
    normalizedSingleSize && !/^default title$/i.test(normalizedSingleSize)
      ? normalizedSingleSize
      : copy.oneSize;
  const sizeControls = optionControls || (firstAvailable
    ? `<label class="customhouse-field customhouse-field--single-option">
        <span class="customhouse-option-header">
          <span>${copy.size}:</span>
          <strong>${escapeHtml(singleSizeLabel)}</strong>
        </span>
        <span class="customhouse-option-pills" aria-label="${copy.sizeOptions}">
          <button class="customhouse-option-pill is-active" type="button" disabled aria-pressed="true"><span>${escapeHtml(singleSizeLabel)}</span></button>
        </span>
      </label>`
    : "");
  const lockedDetails = setup
    ? `<dl class="customhouse-locked-details" aria-label="${locale === "en" ? "Creator product details" : "Information om Creator-produkten"}">
        <div>
          <dt>${copy.color}</dt>
          <dd><span class="customhouse-swatch" style="--ch-swatch:${swatchColor(fixedColor)}" aria-hidden="true"></span>${escapeHtml(fixedColor)}</dd>
        </div>
        <div>
          <dt>${copy.printingMethod}</dt>
          <dd>${escapeHtml(methodLabel(defaultProductionMethod, locale))}</dd>
        </div>
        <div>
          <dt>${copy.designedPlacements}</dt>
          <dd>${escapeHtml(String(placementCount))}</dd>
        </div>
      </dl>`
    : "";
  const productionMethodControls = fixedProductionMethods.length
    ? `<input data-customhouse-production-method type="hidden" name="selectedProductionMethod" value="${escapeHtml(defaultProductionMethod)}">`
    : `<label class="customhouse-field">
        <span>${copy.printingMethod}</span>
        <select data-customhouse-production-method name="selectedProductionMethod" disabled required>
          <option value="">${copy.unavailable}</option>
        </select>
        <span class="customhouse-option-pills" aria-label="${copy.printingMethod}">
          <button class="customhouse-option-pill" type="button" disabled><span>${copy.unavailable}</span></button>
        </span>
      </label>`;
  const productPath =
    getCreatorProductStorefrontUrl(input.collection, input) || "";
  const postUrl = urlWithLocale(`${productPath}/prepare-cart`, locale);
  const collectionUrl = urlWithLocale(
    getCreatorCollectionStorefrontUrl(input.collection) || "/",
    locale,
  );
  const collectionName = input.collection.displayName || input.creator.displayName;
  const priceLabel = variantPriceLabel(firstAvailable);
  const previewImages = productPreviewImages(input);
  const mainPreviewImage = previewImages[0] || null;
  const jsonLd = creatorProductJsonLd({
    name: input.title,
    description: seo.description,
    imageUrls: previewImages,
    canonicalUrl: SHOPIFY_CANONICAL_URL_TOKEN,
    offers: variants.map((variant) => ({
      price: decimalAmountWithMinorSurcharge(
        variant.price.amount,
        defaultProductionSurchargeMinor,
      ),
      priceCurrency: variant.price.currencyCode,
      availableForSale: variant.availableForSale,
      sku: variant.sku,
    })),
  });
  const thumbnails = previewImages.length
    ? previewImages
        .map(
          (url, index) =>
            `<button
              class="customhouse-product-thumb${index === 0 ? " is-active" : ""}"
              type="button"
              data-customhouse-gallery-thumb
              data-gallery-image="${escapeHtml(url)}"
              aria-label="${escapeHtml(index === 0 ? "Show front preview" : "Show back preview")}"
              aria-pressed="${index === 0 ? "true" : "false"}"
            >
              <img src="${escapeHtml(url)}" alt="${escapeHtml(index === 0 ? "Front preview" : "Back preview")}">
            </button>`,
        )
        .join("")
    : `<span class="customhouse-product-thumb"><span aria-hidden="true"></span></span>`;
  const moreProducts = (input.relatedProducts || [])
    .filter((product) => product.id !== input.id)
    .map((product) => {
      const href = urlWithLocale(
        getCreatorProductStorefrontUrl(input.collection, product) || "#",
        locale,
      );
      const preview = productPreviewImages(product)[0] || null;
      const minPrice = product.baseProduct?.priceRange.minVariantPrice;
      const maxPrice = product.baseProduct?.priceRange.maxVariantPrice;
      const priceLabel = minPrice
        ? minPrice.amount === maxPrice?.amount
          ? formatMoney(minPrice.amount, minPrice.currencyCode)
          : `${formatMoney(minPrice.amount, minPrice.currencyCode)} - ${formatMoney(maxPrice?.amount || minPrice.amount, minPrice.currencyCode)}`
        : "";
      return `<a class="customhouse-more__card" href="${href}" data-customhouse-more-card>
        <span class="customhouse-more__favorite material-symbols-outlined" aria-hidden="true">favorite</span>
        <span class="customhouse-more__image">
          ${
            preview
              ? `<img src="${escapeHtml(preview)}" alt="${escapeHtml(product.title)}">`
              : `<span aria-hidden="true"></span>`
          }
        </span>
        <span class="customhouse-more__body">
          <h3>${escapeHtml(product.title)}</h3>
          ${priceLabel ? `<strong class="customhouse-more__price">${priceLabel}</strong>` : ""}
        </span>
        <span class="customhouse-more__button">${copy.viewProduct}</span>
      </a>`;
    })
    .join("");
  const moreSection = moreProducts
    ? `<section class="customhouse-more" data-customhouse-more>
        <header class="customhouse-more__header">
          <span class="customhouse-more__crown" aria-hidden="true">♕</span>
          <h2 class="customhouse-more__title">${copy.moreFrom} <strong>${escapeHtml(collectionName)}</strong></h2>
        </header>
        <div class="customhouse-more__grid">${moreProducts}</div>
        <div class="customhouse-more__controls" aria-label="${copy.moreFrom} ${escapeHtml(collectionName)}">
          <button class="customhouse-more__arrow" type="button" data-customhouse-more-prev aria-label="${copy.previousProducts}">←</button>
          <button class="customhouse-more__arrow" type="button" data-customhouse-more-next aria-label="${copy.nextProducts}">→</button>
        </div>
      </section>`
    : "";
  return html(`<!doctype html>
    <html lang="${locale}">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>${escapeHtml(seo.title)}</title>
        <meta name="description" content="${escapeHtml(seo.description)}">
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,600,0,0" rel="stylesheet">
        ${publicCss()}
      </head>
      <body>
        ${jsonLd ? `<script type="application/ld+json">${jsonLd}</script>` : ""}
        <main class="customhouse-product-page" data-customhouse>
          <section class="customhouse-product-layout">
            <div>
              <div class="customhouse-product-gallery">
                <div class="customhouse-product-thumbs">
                  ${thumbnails}
                </div>
                <div class="customhouse-product-media">
                  ${
                    mainPreviewImage
                      ? `<img data-customhouse-gallery-main src="${escapeHtml(mainPreviewImage)}" alt="${escapeHtml(input.title)}">`
                      : `<span aria-hidden="true"></span>`
                  }
                </div>
              </div>
              <div class="customhouse-service-row" aria-label="${copy.orderPromises}">
                <span><strong>${copy.productionTime}</strong><small>${copy.productionTimeValue}</small></span>
                <span><strong>${copy.shippingTime}</strong><small>${copy.shippingTimeValue}</small></span>
                <span><strong>${copy.madeToOrderTitle}</strong><small>${copy.madeToOrderValue}</small></span>
              </div>
            </div>
            <div class="customhouse-product-panel">
              <a class="customhouse-public-link customhouse-creator-line" href="${collectionUrl}">
                <span>Custom House</span>
                <strong>${copy.by} ${escapeHtml(input.creator.displayName)}</strong>
                <span class="customhouse-verified" aria-label="${copy.verifiedCreator}">✓</span>
              </a>
              <h1>${escapeHtml(input.title)}</h1>
              ${priceLabel ? `<p class="customhouse-product-price" data-customhouse-variant-price>${priceLabel}</p>` : `<p class="customhouse-product-price" data-customhouse-variant-price></p>`}
              <p class="customhouse-product-description">${escapeHtml(input.description || input.baseProductTitle)}</p>
              <p class="customhouse-locked-note">${copy.lockedArtwork}</p>
              ${lockedDetails}
              <form class="customhouse-product-form" data-customhouse-creator-cart data-prepare-url="${postUrl}" data-variants="${jsonAttr(variants)}" data-production-methods="${jsonAttr(productionMethods)}" data-placement-count="${escapeHtml(String(placementCount))}" data-creator-pricing-mode="${escapeHtml(input.creatorPricingMode || "")}">
                ${sizeControls}
                <input type="hidden" name="variantId" value="${escapeHtml(firstAvailable?.cartId || "")}">
                ${productionMethodControls}
                <label class="customhouse-field customhouse-field--quantity">
                  <span>${copy.quantity}</span>
                  <span class="customhouse-qty-row">
                    <span class="customhouse-qty">
                      <button type="button" data-customhouse-qty="-1" aria-label="${copy.decreaseQuantity}">-</button>
                      <input name="quantity" type="number" min="1" max="20" value="1" required>
                      <button type="button" data-customhouse-qty="1" aria-label="${copy.increaseQuantity}">+</button>
                    </span>
                  </span>
                </label>
                <p class="customhouse-made-to-order-note">${copy.madeToOrder}</p>
                <label class="customhouse-acknowledgement"><input name="nonReturnAcknowledged" type="checkbox" required> <span>${copy.nonReturn}</span></label>
                <label class="customhouse-acknowledgement"><input name="termsAccepted" type="checkbox" required> <span>${copy.acceptTermsStart} <a href="/policies/terms-of-service" target="_blank" rel="noopener">${copy.terms}</a>.</span></label>
                <button class="customhouse-add-button" type="submit">${copy.addToCart}</button>
                <p data-customhouse-cart-message role="status" aria-live="polite"></p>
              </form>
            </div>
          </section>
          ${moreSection}
        </main>
        <script>
          (() => {
            const i18n = ${scriptJson(copy)};
            const form = document.querySelector("[data-customhouse-creator-cart]");
            const mainImage = document.querySelector("[data-customhouse-gallery-main]");
            document.querySelectorAll("[data-customhouse-gallery-thumb]").forEach((thumb) => {
              thumb.addEventListener("click", () => {
                const nextImage = thumb.dataset.galleryImage || "";
                if (!mainImage || !nextImage) return;
                mainImage.src = nextImage;
                document.querySelectorAll("[data-customhouse-gallery-thumb]").forEach((item) => {
                  const active = item === thumb;
                  item.classList.toggle("is-active", active);
                  item.setAttribute("aria-pressed", active ? "true" : "false");
                });
              });
            });
            const more = document.querySelector("[data-customhouse-more]");
            if (more) {
              const cards = Array.from(more.querySelectorAll("[data-customhouse-more-card]"));
              const prev = more.querySelector("[data-customhouse-more-prev]");
              const next = more.querySelector("[data-customhouse-more-next]");
              let page = 0;

              function perPage() {
                return window.matchMedia("(max-width: 760px)").matches ? 1 : window.matchMedia("(max-width: 900px)").matches ? 2 : window.matchMedia("(max-width: 1100px)").matches ? 3 : 4;
              }

              function renderMore() {
                const size = perPage();
                const maxPage = Math.max(0, Math.ceil(cards.length / size) - 1);
                page = Math.max(0, Math.min(page, maxPage));
                cards.forEach((card, index) => {
                  card.hidden = index < page * size || index >= page * size + size;
                });
                if (prev) prev.hidden = cards.length <= size;
                if (next) next.hidden = cards.length <= size;
              }

              if (prev) prev.addEventListener("click", () => {
                const size = perPage();
                const maxPage = Math.max(0, Math.ceil(cards.length / size) - 1);
                page = page <= 0 ? maxPage : page - 1;
                renderMore();
              });
              if (next) next.addEventListener("click", () => {
                const size = perPage();
                const maxPage = Math.max(0, Math.ceil(cards.length / size) - 1);
                page = page >= maxPage ? 0 : page + 1;
                renderMore();
              });
              window.addEventListener("resize", renderMore);
              renderMore();
            }
            if (!form) return;
            const message = form.querySelector("[data-customhouse-cart-message]");
            const button = form.querySelector(".customhouse-add-button");
            const variantInput = form.querySelector("[name='variantId']");
            const price = form.querySelector("[data-customhouse-variant-price]");
            const variants = JSON.parse(form.dataset.variants || "[]");
            const productionMethodInput = form.querySelector("[name='selectedProductionMethod']");
            const productionMethods = JSON.parse(form.dataset.productionMethods || "[]");
            const placementCount = Math.max(1, Number(form.dataset.placementCount || 1));
            const creatorPricingMode = String(form.dataset.creatorPricingMode || "");
            let pending = false;

            class CustomHouseCartError extends Error {
              constructor(code, message, meta = {}) {
                super(message);
                this.name = "CustomHouseCartError";
                this.code = code;
                this.meta = meta;
                this.stage = meta.stage || "UNKNOWN";
                this.status = meta.status || null;
              }
            }

            function previewText(value) {
              return String(value || "").replace(/\\s+/g, " ").slice(0, 220);
            }

            function debugCart(meta) {
              console.info("customhouse_creator_cart_debug", {
                stage: meta.stage,
                url: meta.url,
                method: meta.method,
                status: meta.status,
                contentType: meta.contentType,
                redirected: meta.redirected,
                responseUrl: meta.responseUrl,
                responsePreview: meta.responsePreview,
                errorCode: meta.errorCode
              });
            }

            function customerMessage(code, fallback) {
              if (code === "INVALID_VARIANT") return i18n.selectOption;
              if (code === "VARIANT_UNAVAILABLE") return i18n.optionUnavailable;
              if (code === "PITCHPRINT_PROJECT_MISSING" || code === "PITCHPRINT_PREP_FAILED") return i18n.designUnavailable;
              if (code === "NETWORK_ERROR") return i18n.connectionProblem;
              return fallback || i18n.itemUnavailable;
            }

            function selectedVariant() {
              const selected = Array.from(form.querySelectorAll("[data-customhouse-option]")).map((select) => ({
                name: select.dataset.optionName || "",
                value: select.value
              }));
              return variants.find((variant) =>
                selected.every((option) =>
                  variant.selectedOptions?.some((item) => item.name === option.name && item.value === option.value)
                )
              );
            }

            function selectedProductionMethod() {
              const method = String(productionMethodInput?.value || "").trim();
              return productionMethods.find((item) => item.method === method) || null;
            }

            function customhouseMoney(amount, currencyCode) {
              const minor = Math.round(Number(amount || 0) * 100);
              const sign = minor < 0 ? "-" : "";
              const absolute = Math.abs(minor);
              const major = Math.floor(absolute / 100);
              const cents = String(absolute % 100).padStart(2, "0");
              return sign + major + "." + cents + " " + (currencyCode === "SEK" ? "kr" : currencyCode);
            }

            function customhouseMinorMoney(minor, currencyCode) {
              const sign = minor < 0 ? "-" : "";
              const absolute = Math.abs(minor);
              const major = Math.floor(absolute / 100);
              const cents = String(absolute % 100).padStart(2, "0");
              return sign + major + "." + cents + " " + (currencyCode === "SEK" ? "kr" : currencyCode);
            }

            function syncVariant() {
              const variant = selectedVariant();
              const method = selectedProductionMethod();
              variantInput.value = variant?.cartId ? String(variant.cartId) : "";
              button.disabled = !variant || !variant.availableForSale || !method;
              if (price) {
                const productionSurchargeMinor = creatorPricingMode === "BAKED_IN_V1"
                  ? 0
                  : Number(method?.surchargeMinor || 0) * placementCount;
                price.textContent = variant
                  ? customhouseMinorMoney(
                      Math.round(Number(variant.price.amount || 0) * 100) + (Number.isFinite(productionSurchargeMinor) ? productionSurchargeMinor : 0),
                      variant.price.currencyCode
                    )
                  : i18n.unavailable;
              }
            }

            form.querySelectorAll("[data-customhouse-option]").forEach((select) => {
              select.addEventListener("change", syncVariant);
            });
            if (productionMethodInput) {
              productionMethodInput.addEventListener("change", syncVariant);
            }
            form.querySelectorAll("[data-customhouse-option-pill]").forEach((button) => {
              button.addEventListener("click", () => {
                const select = form.querySelector('[name="' + button.dataset.optionTarget + '"]');
                if (!select) return;
                select.value = button.dataset.optionValue || "";
                form
                  .querySelectorAll('[data-option-target="' + button.dataset.optionTarget + '"]')
                  .forEach((item) => {
                    const active = item === button;
                    item.classList.toggle("is-active", active);
                    item.setAttribute("aria-pressed", active ? "true" : "false");
                  });
                const current = form.querySelector('[data-customhouse-option-current="' + button.dataset.optionTarget + '"]');
                if (current) current.textContent = button.dataset.optionLabel || button.dataset.optionValue || "";
                select.dispatchEvent(new Event("change", { bubbles: true }));
              });
            });
            form.querySelectorAll("[data-customhouse-qty]").forEach((button) => {
              button.addEventListener("click", () => {
                const input = form.querySelector("[name='quantity']");
                if (!input) return;
                const next = Math.max(1, Math.min(20, Number(input.value || 1) + Number(button.dataset.customhouseQty || 0)));
                input.value = String(next);
              });
            });
            syncVariant();

            async function fetchStage(stage, url, options) {
              try {
                return await fetch(url, { credentials: "same-origin", ...options });
              } catch (error) {
                if (error instanceof TypeError || error?.name === "AbortError") {
                  throw new CustomHouseCartError(
                    "NETWORK_ERROR",
                    i18n.connectionProblem,
                    { stage, url, method: options?.method || "GET" }
                  );
                }
                throw error;
              }
            }

            function passwordRedirected(response) {
              return response.url && /\\/password(?:$|[?#])/.test(new URL(response.url, window.location.origin).pathname);
            }

            async function readPrepareCartResponse(response, stage, fallbackMessage) {
              const contentType = response.headers.get("content-type") || "";
              const raw = await response.text();
              const meta = {
                stage,
                url: response.url,
                method: "POST",
                status: response.status,
                contentType,
                redirected: response.redirected,
                responseUrl: response.url,
                responsePreview: previewText(raw)
              };
              let code = "REQUEST_FAILED";
              if (passwordRedirected(response)) {
                code = "STOREFRONT_PASSWORD_REDIRECT";
              } else if (!contentType.includes("application/json")) {
                code = "APP_PROXY_HTML_RESPONSE";
              } else if (response.status === 401 || response.status === 403) {
                code = "APP_PROXY_AUTH_FAILED";
              } else if (response.status === 404) {
                code = "APP_PROXY_NOT_FOUND";
              } else if (response.status === 422) {
                code = "PREPARE_CART_422";
              } else if (response.status >= 500) {
                code = "PREPARE_CART_SERVER_ERROR";
              }
              let parsed = null;
              if (contentType.includes("application/json")) {
                try {
                  parsed = JSON.parse(raw);
                } catch {
                  throw new CustomHouseCartError("INVALID_JSON_RESPONSE", i18n.itemUnavailable, meta);
                }
              }
              if (!contentType.includes("application/json")) {
                debugCart({ ...meta, errorCode: code });
                throw new CustomHouseCartError(code, fallbackMessage, meta);
              }
              if (!response.ok || parsed?.ok === false || parsed?.success === false) {
                const exactCode = parsed?.error?.code || parsed?.description || code;
                debugCart({ ...meta, errorCode: exactCode });
                throw new CustomHouseCartError(
                  exactCode,
                  parsed?.error?.message || parsed?.description || parsed?.message || fallbackMessage,
                  meta
                );
              }
              debugCart({ ...meta, errorCode: null });
              return parsed;
            }

            async function readShopifyAjaxResponse(response, stage, fallbackMessage, expectedCartId) {
              const contentType = response.headers.get("content-type") || "";
              const raw = await response.text();
              const meta = {
                stage,
                url: response.url,
                method: "POST",
                status: response.status,
                contentType,
                redirected: response.redirected,
                responseUrl: response.url,
                responsePreview: previewText(raw)
              };
              if (passwordRedirected(response)) {
                debugCart({ ...meta, errorCode: "STOREFRONT_PASSWORD_REDIRECT" });
                throw new CustomHouseCartError(
                  "STOREFRONT_PASSWORD_REDIRECT",
                  "Storefront authentication is required.",
                  meta
                );
              }
              let parsed = null;
              try {
                parsed = raw ? JSON.parse(raw) : null;
              } catch {
                parsed = null;
              }
              if (!response.ok) {
                const code = response.status === 422
                  ? "SHOPIFY_CART_422"
                  : "SHOPIFY_CART_" + response.status;
                debugCart({ ...meta, errorCode: code });
                throw new CustomHouseCartError(
                  code,
                  parsed?.description || parsed?.message || fallbackMessage,
                  meta
                );
              }
              if (!parsed) {
                debugCart({ ...meta, errorCode: "SHOPIFY_CART_INVALID_JSON" });
                throw new CustomHouseCartError(
                  "SHOPIFY_CART_INVALID_JSON",
                  "Shopify returned an invalid cart response.",
                  meta
                );
              }
              if (stage === "SHOPIFY_CART_ADD" && expectedCartId) {
                const items = Array.isArray(parsed.items) ? parsed.items : [parsed];
                const matched = items.some((item) => String(item?.id ?? item?.variant_id ?? "") === String(expectedCartId));
                if (!matched) {
                  debugCart({ ...meta, errorCode: "SHOPIFY_CART_VARIANT_MISMATCH" });
                  throw new CustomHouseCartError(
                    "SHOPIFY_CART_VARIANT_MISMATCH",
                    "Shopify added a different product variant.",
                    meta
                  );
                }
              }
              debugCart({ ...meta, errorCode: null });
              return parsed;
            }

            form.addEventListener("submit", async (event) => {
              event.preventDefault();
              if (pending) return;
              pending = true;
              button.disabled = true;
              message.textContent = i18n.preparing;
              try {
                const prepareUrl = form.dataset.prepareUrl;
                if (!prepareUrl || /undefined/.test(prepareUrl)) {
                  throw new CustomHouseCartError("INVALID_PREPARE_CART_URL", i18n.itemUnavailable, {
                    stage: "PREPARE_CART",
                    url: prepareUrl || ""
                  });
                }
                const response = await fetchStage("PREPARE_CART", prepareUrl, {
                  method: "POST",
                  headers: { "Content-Type": "application/json", "Accept": "application/json" },
                  body: JSON.stringify({
                    variantId: form.variantId.value,
                    selectedProductionMethod: productionMethodInput?.value || "",
                    quantity: Number(form.quantity.value || 1),
                    nonReturnAcknowledged: Boolean(form.nonReturnAcknowledged?.checked),
                    termsAccepted: Boolean(form.termsAccepted?.checked)
                  })
                });
                const prepared = await readPrepareCartResponse(response, "PREPARE_CART", i18n.itemUnavailable);
                const preparedPayload = prepared?.data || prepared;
                const preparedCart = preparedPayload?.cart || prepared.cart || {};
                const preparedItems = Array.isArray(preparedPayload.items)
                  ? preparedPayload.items
                  : Array.isArray(preparedCart.items)
                    ? preparedCart.items
                    : [];
                const cartId = preparedPayload.variant?.cartId || preparedPayload.cartVariantId || preparedPayload.variantId || preparedCart.variant?.cartId || preparedCart.cartVariantId || preparedCart.variantId;
                const cartItems = preparedItems.length
                  ? preparedItems
                  : [{
                      id: cartId,
                      quantity: preparedPayload.quantity || preparedCart.quantity,
                      properties: preparedPayload.properties || preparedCart.properties
                    }];
                if (!cartId) {
                  throw new CustomHouseCartError("MISSING_CART_VARIANT_ID", i18n.itemUnavailable, {
                    stage: "SHOPIFY_CART_ADD"
                  });
                }
                if (String(cartId).startsWith("gid://")) {
                  throw new CustomHouseCartError("INVALID_CART_VARIANT_ID", i18n.itemUnavailable, {
                    stage: "SHOPIFY_CART_ADD"
                  });
                }
                if (!cartItems.every((item) => item?.id && !String(item.id).startsWith("gid://"))) {
                  throw new CustomHouseCartError("INVALID_CART_ITEM", i18n.itemUnavailable, {
                    stage: "SHOPIFY_CART_ADD"
                  });
                }
                message.textContent = i18n.adding;
                const cartAddUrl = (window.Shopify?.routes?.root || "/") + "cart/add.js";
                const cartResponse = await fetchStage("SHOPIFY_CART_ADD", cartAddUrl, {
                  method: "POST",
                  headers: { "Content-Type": "application/json", "Accept": "application/json" },
                  body: JSON.stringify({ items: cartItems })
                });
                await readShopifyAjaxResponse(cartResponse, "SHOPIFY_CART_ADD", i18n.itemUnavailable, cartId);
                message.textContent = i18n.added;
                document.dispatchEvent(new CustomEvent("cart:refresh"));
                document.dispatchEvent(new CustomEvent("customhouse:cart-added"));
                const cartUrl = (window.Shopify?.routes?.root || "/") + "cart.js";
                fetchStage("CART_CONFIRMATION", cartUrl, {
                  method: "GET",
                  headers: { "Accept": "application/json" }
                })
                  .then((cartStateResponse) => readShopifyAjaxResponse(cartStateResponse, "CART_CONFIRMATION", "Unable to refresh cart.", cartId))
                  .then((cartState) => {
                    const lines = Array.isArray(cartState?.items) ? cartState.items : [];
                    const line = lines.find((item) => String(item?.id ?? item?.variant_id ?? "") === String(cartId));
                    debugCart({
                      stage: "CART_CONFIRMATION",
                      url: cartUrl,
                      method: "GET",
                      status: 200,
                      contentType: "parsed",
                      responsePreview: line ? "matching line found" : "matching line not found",
                      errorCode: line ? null : "CART_CONFIRMATION_STALE",
                      attributionPresent: Boolean(line?.properties?._customhouse_attribution),
                      creatorProductPresent: Boolean(line?.properties?._creator_product_id),
                      creatorPreviewPresent: Boolean(line?.properties?._creator_preview_url),
                      pitchprintPresent: Boolean(line?.properties?._pitchprint)
                    });
                  })
                  .catch((error) => {
                    console.info("customhouse_creator_cart_debug", {
                      stage: "CART_CONFIRMATION",
                      code: error?.code || "CART_CONFIRMATION_SKIPPED",
                      status: error?.status || null
                    });
                  });
                window.location.href = (window.Shopify?.routes?.root || "/") + "cart";
              } catch (error) {
                const wrapped = error instanceof CustomHouseCartError
                  ? error
                  : error instanceof TypeError
                    ? new CustomHouseCartError("NETWORK_ERROR", i18n.connectionProblem, { stage: "UNKNOWN" })
                    : new CustomHouseCartError("UNKNOWN_CART_ERROR", i18n.itemUnavailable, { stage: "UNKNOWN" });
                console.warn("customhouse_creator_cart_error", {
                  stage: wrapped.stage,
                  code: wrapped.code,
                  status: wrapped.status
                });
                message.textContent = customerMessage(wrapped.code, wrapped.message);
              } finally {
                button.disabled = false;
                pending = false;
              }
            });
          })();
        </script>
      </body>
    </html>`);
}

function safeSegment(value: string, label: string): string {
  let decoded: string;
  try {
    decoded = decodeURIComponent(value).trim();
  } catch {
    throw new DomainError(
      "INVALID_PROXY_PATH",
      `The ${label} is invalid.`,
      400,
    );
  }
  if (
    !decoded ||
    decoded.length > 100 ||
    !/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(decoded)
  ) {
    throw new DomainError(
      "INVALID_PROXY_PATH",
      `The ${label} is invalid.`,
      400,
    );
  }
  return decoded;
}

export function parseProxyRoute(splat = ""): ProxyRoute {
  const parts = splat.split("/").filter(Boolean);
  if (parts.length === 0) return { kind: "base" };
  if (parts.length === 1 && parts[0] === "creator-terms") {
    return { kind: "creatorTerms" };
  }
  if (parts.length === 1 && parts[0] === "creator-content") {
    return { kind: "creatorContent" };
  }
  if (parts.length === 1 && parts[0] === "creators") {
    return { kind: "creators" };
  }
  if (parts.length === 2 && parts[0] === "creator") {
    return {
      kind: "creator",
      creatorHandle: safeSegment(parts[1], "creator handle"),
    };
  }
  if (parts.length === 2 && parts[0] === "creators") {
    return {
      kind: "creator",
      creatorHandle: safeSegment(parts[1], "creator collection handle"),
    };
  }
  if (
    parts.length === 4 &&
    (parts[0] === "creator" || parts[0] === "creators") &&
    parts[2] === "products"
  ) {
    return {
      kind: "creatorProduct",
      creatorHandle: safeSegment(parts[1], "creator handle"),
      creatorProductId: safeSegment(parts[3], "creator product ID"),
    };
  }
  if (
    parts.length === 5 &&
    (parts[0] === "creator" || parts[0] === "creators") &&
    parts[2] === "products" &&
    parts[4] === "prepare-cart"
  ) {
    return {
      kind: "creatorProductCart",
      creatorHandle: safeSegment(parts[1], "creator handle"),
      creatorProductId: safeSegment(parts[3], "creator product ID"),
    };
  }
  if (parts.length === 2 && parts[0] === "design") {
    return {
      kind: "design",
      designSlug: safeSegment(parts[1], "design slug"),
    };
  }
  if (
    parts.length === 3 &&
    parts[0] === "design" &&
    parts[2] === "cart"
  ) {
    return {
      kind: "designCart",
      designId: safeSegment(parts[1], "design ID"),
    };
  }
  return { kind: "notFound" };
}

function isUnsignedBaseHealthRequest(request: Request, route: ProxyRoute) {
  if (route.kind !== "base" || request.method !== "GET") return false;
  const params = new URL(request.url).searchParams;
  return (
    !params.has("signature") &&
    !params.has("shop") &&
    !params.has("timestamp") &&
    !params.has("logged_in_customer_id") &&
    !params.has("path_prefix")
  );
}

async function safeJsonBody(request: Request): Promise<Record<string, unknown>> {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    throw new DomainError(
      "UNSUPPORTED_MEDIA_TYPE",
      "Send a JSON request body.",
      415,
    );
  }
  let value: unknown;
  try {
    value = await request.json();
  } catch {
    throw new DomainError("INVALID_JSON", "Send valid JSON.", 400);
  }
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new DomainError("INVALID_JSON", "Expected a JSON object.", 400);
  }
  return value as Record<string, unknown>;
}

export async function handleStorefrontProxy(
  request: Request,
  splat = "",
  authenticateProxy?: ProxyAuthenticator,
): Promise<Response> {
  const locale = localeFromRequest(request);
  const proxyFailure = (code: string, message: string, status: number) =>
    failure(code, localizedProxyMessage(locale, code, message), status);
  try {
    if (request.method !== "GET" && request.method !== "POST") {
      return proxyFailure(
        "METHOD_NOT_ALLOWED",
        "This request method is not supported.",
        405,
      );
    }

    const route = parseProxyRoute(splat);
    if (isUnsignedBaseHealthRequest(request, route)) {
      return success({
        message: "Custom House Shopify App Proxy is working",
      });
    }

    if (!new URL(request.url).searchParams.get("signature")) {
      throw new DomainError(
        "MISSING_PROXY_SIGNATURE",
        "The storefront request could not be verified.",
        401,
      );
    }
    if (!authenticateProxy) {
      throw new DomainError(
        "PROXY_AUTHENTICATION_UNAVAILABLE",
        "The storefront request could not be verified.",
        503,
      );
    }
    const context = await authenticateProxy(request);
    const customer = context.customerId
      ? { loggedIn: true, customerId: context.customerId }
      : { loggedIn: false, customerId: null };

    switch (route.kind) {
      case "base":
        return success({
          message: "Custom House Shopify App Proxy is working",
          customer,
        });
      case "creatorTerms":
        if (request.method !== "GET") {
          return proxyFailure(
            "METHOD_NOT_ALLOWED",
            "Creator Terms only supports GET requests.",
            405,
          );
        }
        {
          const config = await db.shopConfig.findUnique({
            where: { shop: context.shop },
            select: { creatorTermsTitle: true, creatorTermsBody: true },
          });
          return storefrontThemeResponse(
            html(
              creatorTermsHtml({
                title: config?.creatorTermsTitle || DEFAULT_CREATOR_TERMS_TITLE,
                body: config?.creatorTermsBody || DEFAULT_CREATOR_TERMS_BODY,
              }, locale),
            ),
            context,
          );
        }
      case "creatorContent":
        if (request.method !== "GET") {
          return proxyFailure(
            "METHOD_NOT_ALLOWED",
            "Creator Content only supports GET requests.",
            405,
          );
        }
        if (!context.client) {
          throw new DomainError(
            "SHOP_NOT_INSTALLED",
            "The marketplace app is not available.",
            503,
          );
        }
        {
          const requestUrl = new URL(request.url);
          const requestedOffset = Number(requestUrl.searchParams.get("offset") || "0");
          const offset = Number.isInteger(requestedOffset) && requestedOffset >= 0
            ? requestedOffset
            : 0;
          const content = await loadPublicCreatorContent(
            context.shop,
            context.client,
            undefined,
            { offset, includeFeatured: offset === 0 },
          );
          if (wantsJson(request)) {
            return success({ route: "creatorContent", ...content });
          }
          return storefrontThemeResponse(
            creatorContentHtml({
              ...content,
            }, { assetOrigin: requestUrl.origin, locale }),
            context,
          );
        }
      case "creators":
        if (request.method !== "GET") {
          return proxyFailure(
            "METHOD_NOT_ALLOWED",
            "Creator listings only support GET requests.",
            405,
          );
        }
        {
          const directory = await listPublicCreatorDirectory(context.shop);
          return success({
            route: "creators",
            ready: true,
            ...directory,
            customer: { loggedIn: customer.loggedIn },
          });
        }
      case "creator":
        if (request.method !== "GET") {
          return proxyFailure(
            "METHOD_NOT_ALLOWED",
            "Creator profiles only support GET requests.",
            405,
          );
        }
        {
          const { collection, creator, products } = context.client
            ? await publicCreatorCollection(
                context.shop,
                route.creatorHandle,
                context.client,
              )
            : await listPublishedCreatorProductsForHandle(
                context.shop,
                route.creatorHandle,
              );
          const data = {
            route: "creator",
            creator: {
              id: creator.id,
              handle: creator.handle,
              displayName: creator.displayName,
            },
            collection: {
              publicHandle: collection.publicHandle,
              displayName: collection.displayName,
              bannerImageUrl: collection.bannerImageUrl,
              bannerTitle: collection.bannerTitle,
              bannerSubtitle: collection.bannerSubtitle,
              bannerUpdatedAt: collection.bannerUpdatedAt,
              socialLinks: publicSocialLinksRecord(creator),
            },
            products: products.map((product) => ({
              id: product.id,
              title: product.title,
              description: product.description,
              creatorId: product.creatorId,
              baseProductTitle: product.baseProductTitle,
              shopifyProductId: product.shopifyProductId,
              shopifyProductHandle: product.shopifyProductHandle,
              previewUrl: product.previewUrl,
              previewUrls: product.previewUrls,
              publishedAt: product.publishedAt,
              priceRange: (product as {
                baseProduct?: {
                  priceRange?: unknown;
                };
              }).baseProduct?.priceRange,
              viewUrl: getCreatorProductStorefrontUrl(collection, product),
            })),
            customer,
          };
          const jsonResponse = wantsJson(request);
          if (jsonResponse) return success(data);
          return storefrontThemeResponse(
            collectionHtml({
              collection,
              creator,
              products,
            }, locale),
            context,
          );
        }
      case "creatorProduct":
        if (request.method !== "GET") {
          return proxyFailure(
            "METHOD_NOT_ALLOWED",
            "Creator products only support GET requests.",
            405,
          );
        }
        if (!context.client) {
          throw new DomainError(
            "SHOP_NOT_INSTALLED",
            "The marketplace app is not available.",
            503,
          );
        }
        {
          const product = await publicCreatorProductDetail(
            context.shop,
            route.creatorHandle,
            route.creatorProductId,
            context.client,
          );
          const related = await publicCreatorCollection(
            context.shop,
            route.creatorHandle,
            context.client,
          );
          const seo = creatorProductSeo({
            title: product.title,
            description: product.description,
            creatorName: product.creator.displayName,
            baseProductTitle: product.baseProductTitle,
          }, locale);
          const data = {
            route: "creatorProduct",
            product: {
              id: product.id,
              title: product.title,
              description: product.description,
              creatorId: product.creatorId,
              creator: {
                handle: product.creator.handle,
                displayName: product.creator.displayName,
              },
              collection: {
                publicHandle: product.collection.publicHandle,
                displayName: product.collection.displayName,
              },
              baseProductTitle: product.baseProductTitle,
              shopifyProductId: product.shopifyProductId,
              shopifyProductHandle: product.shopifyProductHandle,
              previewUrl: product.previewUrl,
              previewUrls: product.previewUrls,
              publishedAt: product.publishedAt,
              creatorPricingMode: product.creatorPricingMode,
              baseProduct: product.baseProduct,
              relatedProducts: related.products
                .filter((item) => item.id !== product.id)
                .slice(0, 12)
                .map((item) => {
                  const relatedBase = item as typeof item & {
                    baseProduct?: {
                      priceRange?: unknown;
                    };
                  };
                  return {
                    id: item.id,
                    title: item.title,
                    description: item.description,
                    baseProductTitle: item.baseProductTitle,
                    previewUrl: item.previewUrl,
                    previewUrls: item.previewUrls,
                    priceRange: relatedBase.baseProduct?.priceRange,
                    viewUrl: getCreatorProductStorefrontUrl(product.collection, item),
                  };
                }),
            },
            customer,
          };
          const jsonResponse = wantsJson(request);
          if (jsonResponse) return success(data);
          return storefrontThemeResponse(
            productHtml({
              ...product,
              seo,
              relatedProducts: related.products
                .filter((item) => item.id !== product.id)
                .slice(0, 12),
            }, locale),
            context,
            { seo },
          );
        }
      case "creatorProductCart":
        if (request.method !== "POST") {
          return proxyFailure(
            "METHOD_NOT_ALLOWED",
            "Adding a creator product to cart requires POST.",
            405,
          );
        }
        if (!context.client) {
          throw new DomainError(
            "SHOP_NOT_INSTALLED",
            "The marketplace app is not available.",
            503,
          );
        }
        {
          const body = await safeJsonBody(request);
          console.info("prepare_cart_received", {
            method: request.method,
            pathname: new URL(request.url).pathname,
            shop: context.shop,
            publicHandle: route.creatorHandle,
            creatorProductId: route.creatorProductId,
            status: "received",
          });
          const cart = await prepareCreatorProductCart(
            context.shop,
            {
              creatorHandle: route.creatorHandle,
              creatorProductId: route.creatorProductId,
              selectedVariantId: body.variantId ?? body.selectedVariantId,
              selectedProductionMethod:
                body.selectedProductionMethod ?? body.productionMethod,
              quantity: body.quantity,
              nonReturnAcknowledged: body.nonReturnAcknowledged,
              termsAccepted: body.termsAccepted,
            },
            context.client,
          );
          return success({
            variant: cart.variant,
            variantId: cart.variantId,
            cartVariantId: cart.cartVariantId,
            quantity: cart.quantity,
            properties: cart.properties,
            production: cart.production,
            items: cart.items,
            cart,
          });
        }
      case "design":
        if (request.method !== "GET") {
          return proxyFailure(
            "METHOD_NOT_ALLOWED",
            "Creator designs only support GET requests.",
            405,
          );
        }
        {
          const product = await getPublishedCreatorProduct(
            context.shop,
            route.designSlug,
          );
          return success({
          route: "design",
            product: {
              id: product.id,
              title: product.title,
              description: product.description,
              creatorId: product.creatorId,
              baseProductTitle: product.baseProductTitle,
              shopifyProductId: product.shopifyProductId,
              shopifyProductHandle: product.shopifyProductHandle,
              previewUrl: product.previewUrl,
              previewUrls: product.previewUrls,
              publishedAt: product.publishedAt,
            },
          customer,
          });
        }
      case "designCart":
        if (request.method !== "POST") {
          return proxyFailure(
            "METHOD_NOT_ALLOWED",
            "Adding a creator design to cart requires POST.",
            405,
          );
        }
        await safeJsonBody(request);
        return proxyFailure(
          "DESIGN_CART_NOT_READY",
          "Creator design purchasing is not available yet.",
          501,
        );
      case "notFound":
        return proxyFailure(
          "PROXY_ROUTE_NOT_FOUND",
          "The requested storefront route was not found.",
          404,
        );
    }
  } catch (error) {
    if (error instanceof DomainError) {
      return proxyFailure(error.code, error.message, error.status);
    }
    if (error instanceof Response && [401, 403].includes(error.status)) {
      return proxyFailure(
        "INVALID_PROXY_SIGNATURE",
        "The storefront request could not be verified.",
        error.status,
      );
    }
    console.error("storefront_proxy_error", {
      route: new URL(request.url).pathname,
      category: "request_failed",
    });
    return proxyFailure(
      "INTERNAL_ERROR",
      "The storefront request could not be completed.",
      500,
    );
  }
}
