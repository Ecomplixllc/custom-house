export const SUPPORTED_LOCALES = ["sv", "en"] as const;

export type AppLocale = (typeof SUPPORTED_LOCALES)[number];
export type TranslationValues = Record<string, string | number>;

const translations = {
  sv: {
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
    "admin.dashboard.salesOrdersChart": "Diagram över försäljning och beställningar",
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
    "admin.dashboard.creatorOrdersHelp": "Betalda Creator-orderrader visas här efter att webhooks har körts.",
    "admin.dashboard.recentActivity": "Senaste aktivitet",
    "admin.dashboard.viewAllActivity": "Visa all aktivitet",
    "admin.dashboard.noActivity": "Ingen aktivitet har registrerats ännu.",
    "admin.dashboard.activityHelp": "Creator-granskningar och synkroniseringshändelser visas här.",
    "admin.dashboard.justNow": "nyss",
    "admin.dashboard.minuteAgo": "för {count} minut sedan",
    "admin.dashboard.minutesAgo": "för {count} minuter sedan",
    "admin.dashboard.hourAgo": "för {count} timme sedan",
    "admin.dashboard.hoursAgo": "för {count} timmar sedan",
    "admin.dashboard.dayAgo": "för {count} dag sedan",
    "admin.dashboard.daysAgo": "för {count} dagar sedan",
    "error.code": "Fel {status}",
    "error.notFound.title": "Sidan hittades inte",
    "error.notFound.message": "Sidan du söker kunde inte hittas.",
    "error.unauthorized.title": "Logga in igen",
    "error.unauthorized.message": "Din session kan ha gått ut. Logga in och försök igen.",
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
    "admin.dashboard.creatorOrdersHelp": "Paid creator order lines will appear here after webhooks run.",
    "admin.dashboard.recentActivity": "Recent Activity",
    "admin.dashboard.viewAllActivity": "View all activity",
    "admin.dashboard.noActivity": "No activity has been recorded yet.",
    "admin.dashboard.activityHelp": "Creator reviews and synchronization events will appear here.",
    "admin.dashboard.justNow": "just now",
    "admin.dashboard.minuteAgo": "{count} minute ago",
    "admin.dashboard.minutesAgo": "{count} minutes ago",
    "admin.dashboard.hourAgo": "{count} hour ago",
    "admin.dashboard.hoursAgo": "{count} hours ago",
    "admin.dashboard.dayAgo": "{count} day ago",
    "admin.dashboard.daysAgo": "{count} days ago",
    "error.code": "Error {status}",
    "error.notFound.title": "Page not found",
    "error.notFound.message": "The page you requested could not be found.",
    "error.unauthorized.title": "Please sign in again",
    "error.unauthorized.message": "Your session may have expired. Please sign in and try again.",
    "error.forbidden.title": "Access denied",
    "error.forbidden.message": "You do not have permission to access this page.",
    "error.generic.title": "Something went wrong",
    "error.generic.message": "We could not complete this request. Please try again.",
    "error.returnToApp": "Return to the app",
    "status.PENDING": "Pending",
    "status.APPROVED": "Approved",
    "status.REJECTED": "Rejected",
    "status.DRAFT": "Draft",
    "status.PUBLISHED": "Published",
  },
} as const;

export const APP_TRANSLATIONS: Record<AppLocale, Record<TranslationKey, string>> =
  translations;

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

export function localeTag(locale: AppLocale): "sv-SE" | "en-GB" {
  return locale === "sv" ? "sv-SE" : "en-GB";
}
