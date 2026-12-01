import { ADMIN_GENERATED_TRANSLATIONS } from "./admin-localization.generated.ts";

export const SUPPORTED_LOCALES = ["sv", "en"] as const;

export type AppLocale = (typeof SUPPORTED_LOCALES)[number];
export type TranslationValues = Record<string, string | number>;

const translations = {
  sv: {
    ...ADMIN_GENERATED_TRANSLATIONS.sv,
    "admin.nav.dashboard": "Översikt",
    "admin.nav.creators": "Creators",
    "admin.nav.creatorContent": "Creator-innehåll",
    "admin.nav.referrals": "Hänvisningar",
    "admin.nav.products": "Produkter",
    "admin.nav.creatorProducts": "Creator-produkter",
    "admin.nav.compatibility": "Kompatibilitet / äldre reparationer",
    "admin.nav.creatorOrders": "Creator-beställningar",
    "admin.nav.payouts": "Utbetalningar",
    "admin.nav.settings": "Inställningar",
    "admin.dashboard.heading": "Översikt",
    "admin.dashboard.welcome": "Välkommen tillbaka, Admin",
    "admin.dashboard.notificationsAria": "Notiser för översikten",
    "admin.dashboard.notifications": "Notiser",
    "admin.dashboard.markAllRead": "Markera alla som lästa",
    "admin.dashboard.read": "Läst",
    "admin.dashboard.open": "Öppna",
    "admin.dashboard.noNotifications": "Inga notiser ännu.",
    "admin.dashboard.metricsAria": "Mätvärden för marknadsplatsen",
    "admin.dashboard.totalCreators": "Totalt antal Creators",
    "admin.dashboard.pendingApplications": "Väntande ansökningar",
    "admin.dashboard.totalOrders": "Totalt antal beställningar",
    "admin.dashboard.totalProducts": "Totalt antal produkter",
    "admin.dashboard.totalSales": "Total försäljning",
    "admin.dashboard.previous30Days": "jämfört med föregående 30 dagar",
    "admin.dashboard.salesOverview": "Försäljningsöversikt",
    "admin.dashboard.last30Days": "Senaste 30 dagarna",
    "admin.dashboard.sales": "Försäljning",
    "admin.dashboard.orders": "Beställningar",
    "admin.dashboard.salesOrdersChart":
      "Diagram över försäljning och beställningar",
    "admin.dashboard.creatorStatus": "Creator-status",
    "admin.dashboard.approved": "Godkända",
    "admin.dashboard.pending": "Väntande",
    "admin.dashboard.rejected": "Avvisade",
    "admin.dashboard.suspended": "Avstängda",
    "admin.dashboard.recentCreatorOrders": "Senaste Creator-beställningar",
    "admin.dashboard.viewAll": "Visa alla",
    "admin.dashboard.newCreatorOrders": "Nya Creator-beställningar",
    "admin.dashboard.readyForProduction": "Redo för produktion",
    "admin.dashboard.inProduction": "I produktion",
    "admin.dashboard.noCreatorOrders": "Inga Creator-beställningar ännu.",
    "admin.dashboard.creatorOrdersHelp":
      "Betalda Creator-orderrader visas här efter att webhooks har körts.",
    "admin.dashboard.recentActivity": "Senaste aktivitet",
    "admin.dashboard.viewAllActivity": "Visa all aktivitet",
    "admin.dashboard.noActivity": "Ingen aktivitet har registrerats ännu.",
    "admin.dashboard.activityHelp":
      "Creator-granskningar och synkroniseringshändelser visas här.",
    "admin.dashboard.justNow": "nyss",
    "admin.dashboard.minuteAgo": "för {count} minut sedan",
    "admin.dashboard.minutesAgo": "för {count} minuter sedan",
    "admin.dashboard.hourAgo": "för {count} timme sedan",
    "admin.dashboard.hoursAgo": "för {count} timmar sedan",
    "admin.dashboard.dayAgo": "för {count} dag sedan",
    "admin.dashboard.daysAgo": "för {count} dagar sedan",
    "admin.common.working": "Arbetar…",
    "admin.common.unknown": "Okänd",
    "admin.error.loadPage": "Sidan kunde inte laddas",
    "admin.status.pendingReview": "Väntar på granskning",
    "admin.status.approved": "Godkänd",
    "admin.status.needsChanges": "Behöver ändras",
    "admin.status.suspended": "Avstängd",
    "admin.status.publishing": "Publicerar",
    "admin.status.published": "Publicerad",
    "admin.status.failed": "Misslyckad",
    "admin.status.archived": "Arkiverad",
    "admin.status.requested": "Begärd",
    "admin.status.processing": "Behandlas",
    "admin.status.paid": "Betald",
    "admin.status.cancelled": "Avbruten",
    "admin.status.pendingVerification": "Väntar på verifiering",
    "admin.status.verified": "Verifierad",
    "admin.status.disabled": "Inaktiverad",
    "admin.action.featuredOrderSaved":
      "Ordningen för utvalda Creators har sparats.",
    "admin.action.creatorOrderUpdated":
      "Creator-beställningen har uppdaterats.",
    "admin.action.liveOrderUnavailable":
      "Liveuppgifter för Shopify-beställningen är inte tillgängliga.",
    "admin.action.repairFailed":
      "Reparationen kunde inte slutföras. Inga historiska ekonomiska poster ändrades.",
    "admin.action.notificationRead": "Notisen har markerats som läst.",
    "admin.action.notificationsRead": "Notiserna har markerats som lästa.",
    "admin.action.creatorApproved": "Creator har godkänts.",
    "admin.action.creatorRejected": "Creator har avvisats.",
    "admin.action.creatorSuspended": "Creator har stängts av.",
    "admin.action.creatorReactivated": "Creator har återaktiverats.",
    "admin.action.creatorDeleted":
      "Creator-profilen har tagits bort permanent. Shopify-kundkontot bevarades.",
    "admin.action.welcomeEmailSent":
      "Välkomstmeddelandet till Creator har skickats.",
    "admin.download.pdf": "PDF-filen har hämtats",
    "admin.download.sessionRefresh":
      "Din Shopify Admin-session behöver uppdateras.",
    "admin.download.noProject":
      "Det finns inget produktionsprojekt för den här historiska beställningen.",
    "admin.download.pitchPrintFailed":
      "PitchPrint kunde inte skapa filen. Försök igen.",
    "admin.download.failed": "Filen kunde inte hämtas. Försök igen.",
    "admin.common.notSubmitted": "Inte inskickat",
    "admin.common.notRecorded": "Inte registrerat",
    "admin.common.all": "Alla",
    "admin.common.enabled": "Aktiverad",
    "admin.common.disabled": "Inaktiverad",
    "admin.common.notProvided": "Inte angivet",
    "admin.common.noEmailSnapshot": "Ingen sparad e-postadress",
    "admin.common.unknownCreator": "Okänd Creator",
    "admin.common.unnamedCreator": "Creator utan namn",
    "admin.common.noReferrerYet": "Ingen hänvisare ännu",
    "admin.common.thisCreator": "denna Creator",
    "admin.common.notSet": "Inte angivet",
    "admin.common.notAvailable": "Inte tillgängligt",
    "admin.common.noTitleSet": "Ingen titel angiven",
    "admin.common.noSubtitleSet": "Ingen undertitel angiven",
    "admin.common.codeNotRecorded": "Kod inte registrerad",
    "admin.common.converted": "Konverterad",
    "admin.common.convertedCreatorRelationship":
      "Konverterad Creator-relation",
    "admin.accessibility.priceInCurrency":
      "{group} {label} pris i {currency}",
    "admin.creatorContent.selectedCount": "{count} av 24 valda",
    "admin.creatorContent.position": "Position {position}",
    "admin.creatorContent.moveUp": "Flytta upp {name}",
    "admin.creatorContent.moveDown": "Flytta ner {name}",
    "admin.creatorContent.remove": "Ta bort {name}",
    "admin.creators.moreActions": "Fler åtgärder för {name}",
    "admin.creators.reviewApplication": "Granska ansökan för {name}",
    "admin.creators.page": "Sida {page}",
    "admin.creators.permanentDeleteConfirm":
      "Ta bort den här Creator-profilen permanent? Shopify-kundkontot tas inte bort.",
    "admin.creators.reactivateConfirm":
      "Återaktivera Creator? Detta återställer åtkomsten till Creator-panelen och den publicerade marknadsplatsnärvaron.",
    "admin.creators.sendWelcomeEmailConfirm":
      "Skicka välkomstmeddelandet för Creator till {recipient}?",
    "admin.creators.deactivateConfirm":
      "Inaktivera denna Creator? Åtkomsten till Creator-panelen och marknadsplatsen stängs av, medan beställningar, produkter, intäkter, utbetalningar och granskningshistorik bevaras.",
    "admin.orders.viewOrder": "Visa {order}",
    "admin.orders.cancelProductionConfirm":
      "Avbryt produktionen för denna Creator-beställning?",
    "admin.csv.date": "Datum",
    "admin.csv.referrer": "Hänvisare",
    "admin.csv.referredCreator": "Hänvisad Creator",
    "admin.csv.creatorSaleSource": "Källa för Creator-försäljning",
    "admin.csv.baseEarning": "Grundersättning",
    "admin.csv.rate": "Sats",
    "admin.csv.amount": "Belopp",
    "admin.referrals.conversionCount": "{count} konverteringar",
    "auth.marketplaceManagement": "Hantering av Creator-marknadsplats",
    "auth.workspaceDescription":
      "En säker arbetsyta för Creator-ansökningar, godkännanden, kollektioner, profiler och designinlämningar.",
    "auth.shopDomain": "Butiksdomän",
    "auth.shopExample": "Exempel: din-butik.myshopify.com",
    "auth.logIn": "Logga in",
    "auth.creatorOperations": "Creator-hantering",
    "auth.creatorOperationsText":
      "Granska ansökningar och hantera Creator-status på ett säkert sätt.",
    "auth.shopifyConnected": "Ansluten till Shopify",
    "auth.shopifyConnectedText":
      "Håll Creator-profiler, kundtaggar och kollektioner synkroniserade.",
    "auth.productionReady": "Redo för produktion",
    "auth.productionReadyText":
      "Byggd för säker inbäddad administration och åtkomst till skyltfönstret.",
    "auth.connectStore": "Anslut din Shopify-butik",
    "auth.missingShop": "Ange butikens domän för att logga in",
    "auth.invalidShop": "Ange en giltig butiksdomän för att logga in",
    "error.code": "Fel {status}",
    "error.notFound.title": "Sidan hittades inte",
    "error.notFound.message": "Sidan du söker kunde inte hittas.",
    "error.unauthorized.title": "Logga in igen",
    "error.unauthorized.message":
      "Din session kan ha gått ut. Logga in och försök igen.",
    "error.forbidden.title": "Åtkomst nekad",
    "error.forbidden.message": "Du har inte behörighet att visa den här sidan.",
    "error.generic.title": "Något gick fel",
    "error.generic.message": "Begäran kunde inte slutföras. Försök igen.",
    "error.returnToApp": "Tillbaka till appen",
    "status.PENDING": "Väntar",
    "status.APPROVED": "Godkänd",
    "status.REJECTED": "Avvisad",
    "status.DRAFT": "Utkast",
    "status.PUBLISHED": "Publicerad",
  },
  en: {
    ...ADMIN_GENERATED_TRANSLATIONS.en,
    "admin.nav.dashboard": "Dashboard",
    "admin.nav.creators": "Creators",
    "admin.nav.creatorContent": "Creator Content",
    "admin.nav.referrals": "Referrals",
    "admin.nav.products": "Products",
    "admin.nav.creatorProducts": "Creator Products",
    "admin.nav.compatibility": "Compatibility / Legacy Repair",
    "admin.nav.creatorOrders": "Creator Orders",
    "admin.nav.payouts": "Payouts",
    "admin.nav.settings": "Settings",
    "admin.dashboard.heading": "Dashboard",
    "admin.dashboard.welcome": "Welcome back, Admin",
    "admin.dashboard.notificationsAria": "Dashboard notifications",
    "admin.dashboard.notifications": "Notifications",
    "admin.dashboard.markAllRead": "Mark all as read",
    "admin.dashboard.read": "Read",
    "admin.dashboard.open": "Open",
    "admin.dashboard.noNotifications": "No notifications yet.",
    "admin.dashboard.metricsAria": "Marketplace metrics",
    "admin.dashboard.totalCreators": "Total Creators",
    "admin.dashboard.pendingApplications": "Pending Applications",
    "admin.dashboard.totalOrders": "Total Orders",
    "admin.dashboard.totalProducts": "Total Products",
    "admin.dashboard.totalSales": "Total Sales",
    "admin.dashboard.previous30Days": "vs previous 30 days",
    "admin.dashboard.salesOverview": "Sales Overview",
    "admin.dashboard.last30Days": "Last 30 days",
    "admin.dashboard.sales": "Sales",
    "admin.dashboard.orders": "Orders",
    "admin.dashboard.salesOrdersChart": "Sales and orders chart",
    "admin.dashboard.creatorStatus": "Creator Status",
    "admin.dashboard.approved": "Approved",
    "admin.dashboard.pending": "Pending",
    "admin.dashboard.rejected": "Rejected",
    "admin.dashboard.suspended": "Suspended",
    "admin.dashboard.recentCreatorOrders": "Recent Creator Orders",
    "admin.dashboard.viewAll": "View all",
    "admin.dashboard.newCreatorOrders": "New Creator Orders",
    "admin.dashboard.readyForProduction": "Ready for Production",
    "admin.dashboard.inProduction": "In Production",
    "admin.dashboard.noCreatorOrders": "No creator orders yet.",
    "admin.dashboard.creatorOrdersHelp":
      "Paid creator order lines will appear here after webhooks run.",
    "admin.dashboard.recentActivity": "Recent Activity",
    "admin.dashboard.viewAllActivity": "View all activity",
    "admin.dashboard.noActivity": "No activity has been recorded yet.",
    "admin.dashboard.activityHelp":
      "Creator reviews and synchronization events will appear here.",
    "admin.dashboard.justNow": "just now",
    "admin.dashboard.minuteAgo": "{count} minute ago",
    "admin.dashboard.minutesAgo": "{count} minutes ago",
    "admin.dashboard.hourAgo": "{count} hour ago",
    "admin.dashboard.hoursAgo": "{count} hours ago",
    "admin.dashboard.dayAgo": "{count} day ago",
    "admin.dashboard.daysAgo": "{count} days ago",
    "admin.common.working": "Working…",
    "admin.common.unknown": "Unknown",
    "admin.error.loadPage": "We could not load this page",
    "admin.status.pendingReview": "Pending Review",
    "admin.status.approved": "Approved",
    "admin.status.needsChanges": "Needs Changes",
    "admin.status.suspended": "Suspended",
    "admin.status.publishing": "Publishing",
    "admin.status.published": "Published",
    "admin.status.failed": "Failed",
    "admin.status.archived": "Archived",
    "admin.status.requested": "Requested",
    "admin.status.processing": "Processing",
    "admin.status.paid": "Paid",
    "admin.status.cancelled": "Cancelled",
    "admin.status.pendingVerification": "Pending Verification",
    "admin.status.verified": "Verified",
    "admin.status.disabled": "Disabled",
    "admin.action.featuredOrderSaved": "Featured Creator ordering saved.",
    "admin.action.creatorOrderUpdated": "Creator order updated.",
    "admin.action.liveOrderUnavailable":
      "Live Shopify order details unavailable.",
    "admin.action.repairFailed":
      "The repair could not be completed. No historical financial records were changed.",
    "admin.action.notificationRead": "Notification marked as read.",
    "admin.action.notificationsRead": "Notifications marked as read.",
    "admin.action.creatorApproved": "Creator approved.",
    "admin.action.creatorRejected": "Creator rejected.",
    "admin.action.creatorSuspended": "Creator suspended.",
    "admin.action.creatorReactivated": "Creator reactivated.",
    "admin.action.creatorDeleted":
      "Creator profile permanently deleted. The Shopify customer account was preserved.",
    "admin.action.welcomeEmailSent": "Creator welcome email sent.",
    "admin.download.pdf": "PDF downloaded",
    "admin.download.sessionRefresh":
      "Your Shopify Admin session needs to be refreshed.",
    "admin.download.noProject":
      "No production project is available for this historical order.",
    "admin.download.pitchPrintFailed":
      "PitchPrint could not generate this file. Please try again.",
    "admin.download.failed": "Unable to download the file. Please try again.",
    "admin.common.notSubmitted": "Not submitted",
    "admin.common.notRecorded": "Not recorded",
    "admin.common.all": "All",
    "admin.common.enabled": "Enabled",
    "admin.common.disabled": "Disabled",
    "admin.common.notProvided": "Not provided",
    "admin.common.noEmailSnapshot": "No email snapshot",
    "admin.common.unknownCreator": "Unknown Creator",
    "admin.common.unnamedCreator": "Unnamed Creator",
    "admin.common.noReferrerYet": "No referrer yet",
    "admin.common.thisCreator": "this Creator",
    "admin.common.notSet": "Not set",
    "admin.common.notAvailable": "Not available",
    "admin.common.noTitleSet": "No title set",
    "admin.common.noSubtitleSet": "No subtitle set",
    "admin.common.codeNotRecorded": "Code not recorded",
    "admin.common.converted": "Converted",
    "admin.common.convertedCreatorRelationship":
      "Converted Creator relationship",
    "admin.accessibility.priceInCurrency":
      "{group} {label} price in {currency}",
    "admin.creatorContent.selectedCount": "{count} / 24 selected",
    "admin.creatorContent.position": "Position {position}",
    "admin.creatorContent.moveUp": "Move up {name}",
    "admin.creatorContent.moveDown": "Move down {name}",
    "admin.creatorContent.remove": "Remove {name}",
    "admin.creators.moreActions": "More actions for {name}",
    "admin.creators.reviewApplication": "Review {name}'s application",
    "admin.creators.page": "Page {page}",
    "admin.creators.permanentDeleteConfirm":
      "Permanently delete this dependency-free CustomHouse Creator profile? The Shopify customer account will not be deleted.",
    "admin.creators.reactivateConfirm":
      "Reactivate Creator? This will restore the Creator's access to their dashboard and published marketplace presence.",
    "admin.creators.sendWelcomeEmailConfirm":
      "Send the Creator welcome email to {recipient}?",
    "admin.creators.deactivateConfirm":
      "Deactivate this Creator? Dashboard and marketplace access will be suspended while orders, products, earnings, payouts, and audit history remain preserved.",
    "admin.orders.viewOrder": "View {order}",
    "admin.orders.cancelProductionConfirm":
      "Cancel this Creator order production item?",
    "admin.csv.date": "Date",
    "admin.csv.referrer": "Referrer",
    "admin.csv.referredCreator": "Referred Creator",
    "admin.csv.creatorSaleSource": "Creator Sale Source",
    "admin.csv.baseEarning": "Base Earning",
    "admin.csv.rate": "Rate",
    "admin.csv.amount": "Amount",
    "admin.referrals.conversionCount": "{count} conversions",
    "auth.marketplaceManagement": "Creator marketplace management",
    "auth.workspaceDescription":
      "A secure workspace for creator applications, approvals, collections, profiles, and design submissions.",
    "auth.shopDomain": "Shop domain",
    "auth.shopExample": "Example: your-store.myshopify.com",
    "auth.logIn": "Log in",
    "auth.creatorOperations": "Creator operations",
    "auth.creatorOperationsText":
      "Review applications and manage creator status safely.",
    "auth.shopifyConnected": "Shopify connected",
    "auth.shopifyConnectedText":
      "Keep creator profiles, customer tags, and collections synchronized.",
    "auth.productionReady": "Production ready",
    "auth.productionReadyText":
      "Built for secure embedded administration and storefront access.",
    "auth.connectStore": "Connect your Shopify store",
    "auth.missingShop": "Please enter your shop domain to log in",
    "auth.invalidShop": "Please enter a valid shop domain to log in",
    "error.code": "Error {status}",
    "error.notFound.title": "Page not found",
    "error.notFound.message": "The page you requested could not be found.",
    "error.unauthorized.title": "Please sign in again",
    "error.unauthorized.message":
      "Your session may have expired. Please sign in and try again.",
    "error.forbidden.title": "Access denied",
    "error.forbidden.message":
      "You do not have permission to access this page.",
    "error.generic.title": "Something went wrong",
    "error.generic.message":
      "We could not complete this request. Please try again.",
    "error.returnToApp": "Return to the app",
    "status.PENDING": "Pending",
    "status.APPROVED": "Approved",
    "status.REJECTED": "Rejected",
    "status.DRAFT": "Draft",
    "status.PUBLISHED": "Published",
  },
} as const;

export const APP_TRANSLATIONS: Record<
  AppLocale,
  Record<TranslationKey, string>
> = translations;

export type TranslationKey = keyof (typeof translations)["en"];

export function normalizeLocale(value: unknown): AppLocale | null {
  const normalized = String(value || "")
    .trim()
    .replace(/_/g, "-")
    .toLowerCase();
  if (!normalized) return null;
  const base = normalized.split("-")[0];
  return SUPPORTED_LOCALES.includes(base as AppLocale)
    ? (base as AppLocale)
    : null;
}

export function resolveLocale(...candidates: unknown[]): AppLocale {
  for (const candidate of candidates) {
    const locale = normalizeLocale(candidate);
    if (locale) return locale;
  }
  return "sv";
}

function acceptedLanguages(value: string | null): string[] {
  if (!value) return [];
  return value
    .split(",")
    .map((entry) => {
      const [language, ...parameters] = entry.trim().split(";");
      const quality = parameters
        .map((parameter) => parameter.trim())
        .find((parameter) => parameter.startsWith("q="));
      return {
        language,
        quality: quality ? Number(quality.slice(2)) || 0 : 1,
      };
    })
    .sort((left, right) => right.quality - left.quality)
    .map(({ language }) => language);
}

export function localeFromRequest(request: Request): AppLocale {
  const url = new URL(request.url);
  return resolveLocale(
    url.searchParams.get("locale"),
    url.searchParams.get("language"),
    ...acceptedLanguages(request.headers.get("accept-language")),
  );
}

export function translate(
  locale: AppLocale,
  key: TranslationKey,
  values: TranslationValues = {},
): string {
  const template =
    APP_TRANSLATIONS[locale]?.[key] ||
    APP_TRANSLATIONS.sv[key] ||
    APP_TRANSLATIONS.en[key];
  return template.replace(/\{([A-Za-z0-9_]+)\}/g, (match, name: string) =>
    Object.prototype.hasOwnProperty.call(values, name)
      ? String(values[name])
      : match,
  );
}

export function translateLiteral(locale: AppLocale, value: string): string {
  const key = (Object.keys(APP_TRANSLATIONS.en) as TranslationKey[]).find(
    (candidate) => APP_TRANSLATIONS.en[candidate] === value,
  );
  return key ? translate(locale, key) : value;
}

export function localeTag(locale: AppLocale): "sv-SE" | "en-GB" {
  return locale === "sv" ? "sv-SE" : "en-GB";
}
