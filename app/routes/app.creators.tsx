import type {
  ActionFunctionArgs,
  HeadersFunction,
  LoaderFunctionArgs,
} from "react-router";
import {
  Form,
  Link,
  useActionData,
  useLoaderData,
  useSearchParams,
} from "react-router";
import { Fragment } from "react";
import { boundary } from "@shopify/shopify-app-react-router/server";
import type { CreatorStatus, ReferralAttributionStatus } from "@prisma/client";
import {
  AdminStyles,
  SafeAdminError,
  StatusBadge,
  SubmitButton,
} from "../components/admin-ui";
import { creatorRowPresentation } from "../components/creator-directory-presentation";
import db from "../db.server";
import { authenticate } from "../shopify.server";
import {
  markAdminNotificationRead,
  markAllAdminNotificationsRead,
} from "../services/admin-notifications.server";
import {
  approveCreatorApplication,
  rejectCreatorApplication,
} from "../services/creator-application.server";
import {
  changeCreatorStatus,
  deleteCreatorPermanently,
  reactivateCreator,
} from "../services/creator.server";
import { DomainError } from "../services/domain";
import { sendCreatorWelcomeEmail } from "../services/creator-welcome-email.server";
import {
  referralEarningsGeneratedByCreator,
  referralFinancialsForCreatorAdmin,
} from "../services/creator-referral-earnings.server";
import { getCreatorUnifiedEarningsSummary } from "../services/creator-sales.server";
import { AdminGraphqlClient } from "../services/shopify-graphql.server";
import { useLocalization } from "../localization";
import {
  localeFromRequest,
  translate,
  type AppLocale,
} from "../services/localization";

const STATUSES = ["PENDING", "APPROVED", "REJECTED", "SUSPENDED"] as const;
const DEFAULT_CREATOR_PAGE_SIZE = 10;
const CREATOR_PAGE_SIZE_OPTIONS = [10, 25, 50] as const;

function parsePositiveInteger(value: string | null, fallback: number) {
  const parsed = Number.parseInt(value || "", 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

type ReferralAttributionView = {
  id: string;
  status: ReferralAttributionStatus;
  shopifyCustomerId: string;
  referrerCreatorId: string;
  referralCodeSnapshot: string;
  capturedAt: Date;
  convertedAt: Date | null;
  referrerCreator: {
    id: string;
    displayName: string;
    referralCode: string;
  } | null;
};

type ReferralInfo = {
  source: "ATTRIBUTION" | "CREATOR_RELATION" | null;
  referrerId: string | null;
  referrerName: string | null;
  referralCodeSnapshot: string | null;
  currentReferrerCode: string | null;
  status: ReferralAttributionStatus | null;
  capturedAt: Date | null;
  convertedAt: Date | null;
  inconsistent: boolean;
};

function parseJsonList(value: string | null | undefined) {
  try {
    const parsed = JSON.parse(value || "[]");
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

function formatDate(
  value: Date | string | null | undefined,
  languageTag: string,
  emptyLabel: string,
) {
  if (!value) return emptyLabel;
  return new Intl.DateTimeFormat(languageTag, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

function formatDateTime(
  value: Date | string | null | undefined,
  languageTag: string,
  emptyLabel: string,
) {
  if (!value) return emptyLabel;
  return new Intl.DateTimeFormat(languageTag, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

function timeAgo(date: Date | string, locale: AppLocale) {
  const value = new Date(date);
  const seconds = Math.max(
    1,
    Math.floor((Date.now() - value.getTime()) / 1000),
  );
  if (seconds < 60) return translate(locale, "admin.dashboard.justNow");
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) {
    return translate(
      locale,
      minutes === 1
        ? "admin.dashboard.minuteAgo"
        : "admin.dashboard.minutesAgo",
      { count: minutes },
    );
  }
  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return translate(
      locale,
      hours === 1 ? "admin.dashboard.hourAgo" : "admin.dashboard.hoursAgo",
      { count: hours },
    );
  }
  const days = Math.floor(hours / 24);
  return translate(
    locale,
    days === 1 ? "admin.dashboard.dayAgo" : "admin.dashboard.daysAgo",
    { count: days },
  );
}

function titleCase(value: string) {
  return value[0] + value.slice(1).toLowerCase();
}

function totalsLabel(
  totals:
    Array<{ original: string; adjustments: string; final: string }> | undefined,
  field: "original" | "adjustments" | "final",
) {
  return (
    totals
      ?.map((total) => total[field])
      .filter(Boolean)
      .join(" + ") || "0.00 kr"
  );
}

const STATUS_TAB_KEYS = {
  ALL: "admin.common.all",
  PENDING: "status.PENDING",
  APPROVED: "status.APPROVED",
  REJECTED: "status.REJECTED",
  SUSPENDED: "admin.dashboard.suspended",
} as const;

function creatorInitials(name: string | null | undefined) {
  const words = String(name || "CH")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  return (
    words.length > 1 ? `${words[0][0]}${words[1][0]}` : words[0]?.[0] || "C"
  ).toUpperCase();
}

function safeAvatarUrl(value: string | null | undefined) {
  const text = String(value || "").trim();
  if (!text) return null;
  try {
    const url = new URL(text);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

function safeBannerUrl(value: string | null | undefined) {
  return safeAvatarUrl(value);
}

function socialPlatformKey(value: string | null | undefined) {
  const platform = String(value || "").toLowerCase();
  if (platform.includes("tiktok")) return "tiktok";
  if (platform.includes("youtube")) return "youtube";
  if (platform.includes("instagram")) return "instagram";
  return "social";
}

function CreatorPermanentDeleteForm({ creatorId }: { creatorId: string }) {
  const { t } = useLocalization();
  return (
    <Form
      method="post"
      className="creator-table-action creator-table-action--delete"
    >
      <input type="hidden" name="creatorId" value={creatorId} />
      <p className="creator-table-subtext">
        {t(
          "admin.generated.creators.permanent_deletion_is_limited_to_dependency_free_test__c77f813",
        )}
      </p>
      <label>
        {t("admin.generated.creators.type_delete_b58bbc9")}
        <input
          name="confirmation"
          pattern="DELETE"
          title={t("admin.generated.creators.type_delete_exactly_658f6ff")}
          autoComplete="off"
          required
        />
      </label>
      <SubmitButton
        name="intent"
        value="DELETE_PERMANENTLY"
        confirmMessage={t("admin.creators.permanentDeleteConfirm")}
      >
        {t("admin.generated.creators.delete_permanently_e63b515")}
      </SubmitButton>
    </Form>
  );
}

function referralAttributionForCustomer(
  map: Map<string, ReferralAttributionView>,
  customerId: string,
) {
  return map.get(customerId) || null;
}

function referralInfoForCreator(
  creator: {
    id: string;
    shop: string;
    customerId: string;
    referredByCreatorId: string | null;
    referredByCreator?: {
      id: string;
      displayName: string;
      referralCode: string;
    } | null;
  },
  attribution: ReferralAttributionView | null,
): ReferralInfo {
  if (creator.referredByCreatorId) {
    const convertedAttribution =
      attribution?.status === "CONVERTED" ? attribution : null;
    const inconsistent = Boolean(
      convertedAttribution &&
      convertedAttribution.referrerCreatorId !== creator.referredByCreatorId,
    );
    if (inconsistent) {
      console.warn("creator_referral_inconsistency_detected", {
        shop: creator.shop,
        creatorId: creator.id,
        attributionId: convertedAttribution?.id,
      });
    }
    return {
      source: "CREATOR_RELATION",
      referrerId: creator.referredByCreatorId,
      referrerName: creator.referredByCreator?.displayName || null,
      referralCodeSnapshot: convertedAttribution?.referralCodeSnapshot || null,
      currentReferrerCode: creator.referredByCreator?.referralCode || null,
      status: convertedAttribution?.status || null,
      capturedAt: convertedAttribution?.capturedAt || null,
      convertedAt: convertedAttribution?.convertedAt || null,
      inconsistent,
    };
  }
  if (attribution?.status === "CAPTURED") {
    return {
      source: "ATTRIBUTION",
      referrerId: attribution.referrerCreatorId,
      referrerName:
        attribution.referrerCreator?.displayName || null,
      referralCodeSnapshot: attribution.referralCodeSnapshot,
      currentReferrerCode: attribution.referrerCreator?.referralCode || null,
      status: attribution.status,
      capturedAt: attribution.capturedAt,
      convertedAt: attribution.convertedAt,
      inconsistent: false,
    };
  }
  return {
    source: null,
    referrerId: null,
    referrerName: null,
    referralCodeSnapshot: null,
    currentReferrerCode: null,
    status: null,
    capturedAt: null,
    convertedAt: null,
    inconsistent: false,
  };
}

function emptyReferralInfo(): ReferralInfo {
  return {
    source: null,
    referrerId: null,
    referrerName: null,
    referralCodeSnapshot: null,
    currentReferrerCode: null,
    status: null,
    capturedAt: null,
    convertedAt: null,
    inconsistent: false,
  };
}

export async function loader({ request }: LoaderFunctionArgs) {
  const { session } = await authenticate.admin(request);
  const locale = localeFromRequest(request);
  const url = new URL(request.url);
  const rawStatus = (
    url.searchParams.get("status") || url.searchParams.get("tab")
  )?.toUpperCase();
  const status = STATUSES.find((item) => item === rawStatus);
  const search = url.searchParams.get("q")?.trim();
  const selectedCreatorId = url.searchParams.get("creator")?.trim() || null;
  const requestedPage = parsePositiveInteger(url.searchParams.get("page"), 1);
  const requestedPageSize = parsePositiveInteger(
    url.searchParams.get("pageSize"),
    DEFAULT_CREATOR_PAGE_SIZE,
  );
  const pageSize = CREATOR_PAGE_SIZE_OPTIONS.includes(
    requestedPageSize as (typeof CREATOR_PAGE_SIZE_OPTIONS)[number],
  )
    ? requestedPageSize
    : DEFAULT_CREATOR_PAGE_SIZE;

  const searchWhere = search
    ? {
        OR: [
          { id: { contains: search, mode: "insensitive" as const } },
          { customerId: { contains: search, mode: "insensitive" as const } },
          { displayName: { contains: search, mode: "insensitive" as const } },
          { legalName: { contains: search, mode: "insensitive" as const } },
          { handle: { contains: search, mode: "insensitive" as const } },
          { emailSnapshot: { contains: search, mode: "insensitive" as const } },
          {
            primaryProfileUrl: {
              contains: search,
              mode: "insensitive" as const,
            },
          },
          { portfolioUrl: { contains: search, mode: "insensitive" as const } },
          { bio: { contains: search, mode: "insensitive" as const } },
          {
            socialLinksJson: { contains: search, mode: "insensitive" as const },
          },
          { referralCode: { contains: search, mode: "insensitive" as const } },
          {
            referredByCreator: {
              is: {
                displayName: { contains: search, mode: "insensitive" as const },
              },
            },
          },
        ],
      }
    : {};

  const where = {
    shop: session.shop,
    ...(status ? { status } : {}),
    ...searchWhere,
  };

  const [creatorTotal, counts, notifications, unreadNotifications] =
    await Promise.all([
      db.creator.count({ where }),
      db.creator.groupBy({
        by: ["status"],
        where: { shop: session.shop },
        _count: { _all: true },
      }),
      db.adminNotification.findMany({
        where: { shop: session.shop },
        orderBy: { createdAt: "desc" },
        take: 8,
      }),
      db.adminNotification.count({
        where: { shop: session.shop, readAt: null },
      }),
    ]);
  const totalPages = Math.max(1, Math.ceil(creatorTotal / pageSize));
  const page = Math.min(requestedPage, totalPages);
  const creators = await db.creator.findMany({
    where,
    orderBy: [{ submittedAt: "desc" }, { createdAt: "desc" }],
    skip: (page - 1) * pageSize,
    take: pageSize,
    include: {
      _count: {
        select: {
          submissions: true,
          creatorProducts: true,
          sales: true,
        },
      },
      referredByCreator: {
        select: {
          id: true,
          displayName: true,
          referralCode: true,
        },
      },
      marketplaceCollection: {
        select: {
          publicHandle: true,
          bannerImageUrl: true,
          bannerTitle: true,
          bannerSubtitle: true,
          bannerUpdatedAt: true,
        },
      },
    },
  });

  const creatorCustomerIds = creators.map((creator) => creator.customerId);
  const creatorAttributions = creatorCustomerIds.length
    ? await db.referralAttribution.findMany({
        where: {
          shop: session.shop,
          shopifyCustomerId: { in: creatorCustomerIds },
        },
        include: {
          referrerCreator: {
            select: {
              id: true,
              displayName: true,
              referralCode: true,
            },
          },
        },
      })
    : [];
  const attributionByCustomer = new Map(
    creatorAttributions.map((attribution) => [
      attribution.shopifyCustomerId,
      attribution as ReferralAttributionView,
    ]),
  );

  const selectedCreator = selectedCreatorId
    ? await db.creator.findFirst({
        where: { shop: session.shop, id: selectedCreatorId },
        include: {
          referredByCreator: {
            select: {
              id: true,
              displayName: true,
              referralCode: true,
            },
          },
          _count: {
            select: {
              creatorProducts: true,
              submissions: true,
              sales: true,
              referredCreators: true,
            },
          },
          marketplaceCollection: {
            select: {
              publicHandle: true,
              bannerImageUrl: true,
              bannerTitle: true,
              bannerSubtitle: true,
              bannerUpdatedAt: true,
            },
          },
        },
      })
    : null;
  const selectedAttribution = selectedCreator
    ? ((await db.referralAttribution.findUnique({
        where: {
          shop_shopifyCustomerId: {
            shop: session.shop,
            shopifyCustomerId: selectedCreator.customerId,
          },
        },
        include: {
          referrerCreator: {
            select: {
              id: true,
              displayName: true,
              referralCode: true,
            },
          },
        },
      })) as ReferralAttributionView | null)
    : null;
  const [referralCounts, referredCreators] = selectedCreator
    ? await Promise.all([
        db.creator.groupBy({
          by: ["status"],
          where: {
            shop: session.shop,
            referredByCreatorId: selectedCreator.id,
          },
          _count: { _all: true },
        }),
        db.creator.findMany({
          where: {
            shop: session.shop,
            referredByCreatorId: selectedCreator.id,
          },
          orderBy: [{ submittedAt: "desc" }, { createdAt: "desc" }],
          take: 25,
          select: {
            id: true,
            displayName: true,
            status: true,
            customerId: true,
            submittedAt: true,
            createdAt: true,
          },
        }),
      ])
    : [[], []];
  const referredAttributions = referredCreators.length
    ? await db.referralAttribution.findMany({
        where: {
          shop: session.shop,
          shopifyCustomerId: {
            in: referredCreators.map((creator) => creator.customerId),
          },
        },
        select: {
          shopifyCustomerId: true,
          referralCodeSnapshot: true,
          status: true,
          capturedAt: true,
          convertedAt: true,
          referrerCreatorId: true,
        },
      })
    : [];
  const referredAttributionByCustomer = new Map(
    referredAttributions.map((attribution) => [
      attribution.shopifyCustomerId,
      attribution,
    ]),
  );

  const selectedReferral = selectedCreator
    ? referralInfoForCreator(selectedCreator, selectedAttribution)
    : emptyReferralInfo();
  const [
    selectedReferralFinancials,
    selectedGeneratedFinancials,
    selectedUnifiedEarnings,
  ] = selectedCreator
    ? await Promise.all([
        referralFinancialsForCreatorAdmin({
          shop: session.shop,
          creatorId: selectedCreator.id,
          page: 1,
          pageSize: 10,
        }),
        referralEarningsGeneratedByCreator({
          shop: session.shop,
          creatorId: selectedCreator.id,
          page: 1,
          pageSize: 10,
        }),
        getCreatorUnifiedEarningsSummary({
          shop: session.shop,
          creatorId: selectedCreator.id,
        }),
      ])
    : [null, null, null];

  return {
    creators: creators.map((creator) => ({
      ...creator,
      referralInfo: referralInfoForCreator(
        creator,
        referralAttributionForCustomer(
          attributionByCustomer,
          creator.customerId,
        ),
      ),
    })),
    counts: Object.fromEntries(
      counts.map((row) => [row.status, row._count._all]),
    ),
    notifications: notifications.map((item) => ({
      id: item.id,
      title: item.title,
      message: item.message,
      time: timeAgo(item.createdAt, locale),
      unread: !item.readAt,
      actionUrl: item.actionUrl || "/app/creators",
    })),
    search: search || "",
    tab: status || "ALL",
    pagination: {
      page,
      pageSize,
      total: creatorTotal,
      totalPages,
      start: creatorTotal ? (page - 1) * pageSize + 1 : 0,
      end: Math.min(page * pageSize, creatorTotal),
      pageSizeOptions: CREATOR_PAGE_SIZE_OPTIONS,
    },
    unreadNotifications,
    selectedCreator,
    selectedReferral,
    selectedReferralFinancials,
    selectedGeneratedFinancials,
    selectedUnifiedEarnings,
    referralSummary: Object.fromEntries(
      referralCounts.map((row) => [row.status, row._count._all]),
    ),
    referredCreators: referredCreators.map((creator) => ({
      ...creator,
      attribution:
        referredAttributionByCustomer.get(creator.customerId) || null,
    })),
  };
}

export async function action({ request }: ActionFunctionArgs) {
  const { session, admin } = await authenticate.admin(request);
  const form = await request.formData();
  const intent = String(form.get("intent") || "");
  const creatorId = String(form.get("creatorId") || "");
  const reason = String(form.get("reason") || "");
  const client = new AdminGraphqlClient(admin);

  if (intent === "MARK_NOTIFICATION_READ") {
    await markAdminNotificationRead(
      session.shop,
      String(form.get("notificationId") || ""),
    );
    return { ok: true, message: "Notification marked as read." };
  }
  if (intent === "MARK_ALL_NOTIFICATIONS_READ") {
    await markAllAdminNotificationsRead(session.shop);
    return { ok: true, message: "Notifications marked as read." };
  }

  if (!creatorId) throw new Response("Creator is required", { status: 400 });

  if (intent === "APPROVE") {
    await approveCreatorApplication(session.shop, creatorId, client);
    return { ok: true, message: "Creator approved." };
  }
  if (intent === "REJECT") {
    await rejectCreatorApplication(session.shop, creatorId, reason, client);
    return { ok: true, message: "Creator rejected." };
  }
  if (intent === "SUSPEND") {
    await changeCreatorStatus(
      session.shop,
      creatorId,
      "SUSPENDED",
      client,
      reason || "Suspended by admin",
    );
    return { ok: true, message: "Creator suspended." };
  }
  if (intent === "REACTIVATE") {
    await reactivateCreator(session.shop, creatorId, client);
    return { ok: true, message: "Creator reactivated." };
  }
  if (intent === "DELETE_PERMANENTLY") {
    try {
      await deleteCreatorPermanently(
        session.shop,
        creatorId,
        form.get("confirmation"),
      );
      return {
        ok: true,
        message:
          "Creator profile permanently deleted. The Shopify customer account was preserved.",
      };
    } catch (error) {
      if (
        error instanceof DomainError &&
        ["CREATOR_DELETE_BLOCKED", "CREATOR_DELETE_CONFIRMATION"].includes(
          error.code,
        )
      ) {
        return { ok: false, message: error.message };
      }
      throw error;
    }
  }
  if (intent === "SEND_WELCOME_EMAIL") {
    const result = await sendCreatorWelcomeEmail(session.shop, creatorId);
    if (result.sent) {
      return { ok: true, message: "Creator welcome email sent." };
    }
    const message = {
      "transport-unconfigured":
        "Welcome email delivery is not configured. Connect an email transport in the app environment before retrying.",
      "email-unavailable":
        "This Creator does not have a deliverable email address.",
      "delivery-failed":
        "Welcome email delivery failed. The Creator remains eligible for retry.",
      "not-eligible": "This Creator is no longer eligible for a welcome email.",
    }[result.reason];
    return { ok: false, message };
  }
  throw new Response("Invalid action", { status: 400 });
}

export default function Creators() {
  const { languageTag, t, text } = useLocalization();
  const {
    creators,
    counts,
    notifications,
    referredCreators,
    referralSummary,
    search,
    selectedCreator,
    selectedGeneratedFinancials,
    selectedReferral,
    selectedReferralFinancials,
    selectedUnifiedEarnings,
    pagination,
    tab,
    unreadNotifications,
  } = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();
  const [params, setSearchParams] = useSearchParams();
  const total = Object.values(counts).reduce(
    (sum, value) => sum + Number(value || 0),
    0,
  );
  const needsAttention =
    Number(counts.REJECTED || 0) + Number(counts.SUSPENDED || 0);
  const hasClearableFilters = Boolean(
    search ||
    tab !== "ALL" ||
    params.get("q") ||
    params.get("status") ||
    params.get("tab"),
  );

  function setStatusFilter(status: "ALL" | CreatorStatus) {
    const next = new URLSearchParams(params);
    next.delete("tab");
    next.delete("creator");
    next.delete("page");
    if (status === "ALL") {
      next.delete("status");
    } else {
      next.set("status", status.toLowerCase());
    }
    setSearchParams(next, { replace: true });
  }

  function clearFilters() {
    setSearchParams(new URLSearchParams(), { replace: true });
  }

  function setCreatorPage(page: number) {
    const next = new URLSearchParams(params);
    next.set("page", String(page));
    next.set("pageSize", String(pagination.pageSize));
    setSearchParams(next, { replace: true });
  }

  function setCreatorPageSize(pageSize: string) {
    const next = new URLSearchParams(params);
    next.delete("page");
    next.set("pageSize", pageSize);
    setSearchParams(next, { replace: true });
  }

  const creatorPages = Array.from(
    { length: pagination.totalPages },
    (_, index) => index + 1,
  ).filter(
    (page) =>
      pagination.totalPages <= 5 ||
      page === 1 ||
      page === pagination.totalPages ||
      Math.abs(page - pagination.page) <= 1,
  );
  const selectedBannerUrl = safeBannerUrl(
    selectedCreator?.marketplaceCollection?.bannerImageUrl,
  );
  const selectedDisplayName =
    selectedCreator?.displayName ||
    selectedCreator?.legalName ||
    t("admin.common.unnamedCreator");
  const selectedAvatarUrl = safeAvatarUrl(selectedCreator?.profileImageUrl);
  const selectedBannerStatus = selectedCreator?.marketplaceCollection
    ?.bannerImageUrl
    ? t("admin.generated.creators.banner_configured_b06a7c5")
    : t("admin.generated.creators.no_banner_24a84dd");
  const selectedCollectionTitle =
    selectedCreator?.marketplaceCollection?.bannerTitle ||
    t("admin.common.noTitleSet");
  const selectedCollectionSubtitle =
    selectedCreator?.marketplaceCollection?.bannerSubtitle ||
    t("admin.common.noSubtitleSet");

  return (
    <s-page heading={t("admin.generated.creators.creators_029d528")}>
      <AdminStyles />
      <div className="creator-admin-page">
        <header className="creator-admin-header">
          <div>
            <span className="creator-admin-eyebrow">
              {t("admin.generated.creators.creator_operations_908f923")}
            </span>
            <h1>{t("admin.generated.creators.creators_029d528")}</h1>
            <p>
              {t(
                "admin.generated.creators.manage_every_creator_account_from_one_table_pending_ap_cac0400",
              )}
            </p>
          </div>
          <div className="creator-admin-header-actions">
            <details className="admin-notification-menu creator-notification-menu">
              <summary
                className="creator-admin-bell"
                aria-label={t(
                  "admin.generated.creators.creator_notifications_1b5423c",
                )}
              >
                <span aria-hidden="true">
                  {t("admin.generated.creators.notifications_1b60d2e")}
                </span>
                {unreadNotifications ? (
                  <strong>
                    {unreadNotifications > 9 ? "9+" : unreadNotifications}
                  </strong>
                ) : null}
              </summary>
              <div className="admin-notification-panel">
                <header>
                  <h2>{t("admin.generated.creators.notifications_753a22b")}</h2>
                  {unreadNotifications > 0 ? (
                    <Form method="post">
                      <button
                        type="submit"
                        name="intent"
                        value="MARK_ALL_NOTIFICATIONS_READ"
                      >
                        {t("admin.generated.creators.mark_all_as_read_1b83163")}
                      </button>
                    </Form>
                  ) : null}
                </header>
                {notifications.length ? (
                  <div className="admin-notification-list">
                    {notifications.map((item) => (
                      <article
                        className={`admin-notification-item${item.unread ? " is-unread" : ""}`}
                        key={item.id}
                      >
                        <span aria-hidden="true" />
                        <div>
                          <strong>{item.title}</strong>
                          <p>{text(item.message)}</p>
                          <small>{item.time}</small>
                        </div>
                        {item.unread ? (
                          <Form method="post">
                            <input
                              type="hidden"
                              name="notificationId"
                              value={item.id}
                            />
                            <button
                              type="submit"
                              name="intent"
                              value="MARK_NOTIFICATION_READ"
                            >
                              {t("admin.generated.creators.read_852b438")}
                            </button>
                          </Form>
                        ) : null}
                        <Link to={item.actionUrl}>
                          {t("admin.generated.creators.open_cf9b770")}
                        </Link>
                      </article>
                    ))}
                  </div>
                ) : (
                  <p className="admin-notification-empty">
                    {t("admin.generated.creators.no_notifications_yet_5537c60")}
                  </p>
                )}
              </div>
            </details>
          </div>
        </header>

        {actionData && "message" in actionData && (
          <div className="creator-admin-message">
            {text(actionData.message)}
          </div>
        )}

        <section className="creator-admin-stats">
          <article className="creator-stat-card--total">
            <span
              className="creator-icon creator-icon--team"
              aria-hidden="true"
            />
            <div>
              <p>{t("admin.generated.creators.total_creators_7871293")}</p>
              <strong>{total}</strong>
              <small>
                {t("admin.generated.creators.all_creator_accounts_de6c451")}
              </small>
            </div>
            <em className="creator-stat-trend creator-stat-trend--up">12%</em>
          </article>
          <article className="creator-stat-card--pending">
            <span
              className="creator-icon creator-icon--pending"
              aria-hidden="true"
            />
            <div>
              <p>{t("admin.generated.creators.pending_review_9aab7ff")}</p>
              <strong>{counts.PENDING || 0}</strong>
              <small>
                {t("admin.generated.creators.awaiting_admin_decision_f76f941")}
              </small>
            </div>
            <em className="creator-stat-trend creator-stat-trend--flat">0%</em>
          </article>
          <article className="creator-stat-card--approved">
            <span
              className="creator-icon creator-icon--success"
              aria-hidden="true"
            />
            <div>
              <p>{t("admin.generated.creators.approved_41b81eb")}</p>
              <strong>{counts.APPROVED || 0}</strong>
              <small>
                {t("admin.generated.creators.live_creator_accounts_c473f10")}
              </small>
            </div>
            <em className="creator-stat-trend creator-stat-trend--up">10%</em>
          </article>
          <article className="creator-stat-card--attention">
            <span
              className="creator-icon creator-icon--warning"
              aria-hidden="true"
            />
            <div>
              <p>{t("admin.generated.creators.needs_attention_3dcfe8c")}</p>
              <strong>{needsAttention}</strong>
              <small>
                {t("admin.generated.creators.rejected_or_suspended_5d22fed")}
              </small>
            </div>
            <em className="creator-stat-trend creator-stat-trend--down">5%</em>
          </article>
        </section>

        <section className="creator-admin-toolbar">
          <Form method="get" className="creator-table-search-form">
            <label
              aria-label={t("admin.generated.creators.search_creators_5edc316")}
            >
              <span
                className="creator-mini-icon creator-mini-icon--search"
                aria-hidden="true"
              />
              <input
                name="q"
                defaultValue={search}
                placeholder={t(
                  "admin.generated.creators.search_creators_by_name_email_or_username_1f81d8a",
                )}
              />
            </label>
            {tab !== "ALL" && (
              <input type="hidden" name="status" value={tab.toLowerCase()} />
            )}
            <input type="hidden" name="pageSize" value={pagination.pageSize} />
            <div className="creator-toolbar-actions">
              <nav
                className="creator-application-tabs"
                aria-label={t(
                  "admin.generated.creators.creator_status_e90824d",
                )}
              >
                {(["ALL", ...STATUSES] as Array<"ALL" | CreatorStatus>).map(
                  (item) => (
                    <button
                      type="button"
                      key={item}
                      className={tab === item ? "is-active" : ""}
                      onClick={() => setStatusFilter(item)}
                    >
                      {t(STATUS_TAB_KEYS[item])}
                    </button>
                  ),
                )}
              </nav>
              <SubmitButton>
                {t("admin.generated.creators.filters_96e5782")}
              </SubmitButton>
              {hasClearableFilters ? (
                <button
                  className="creator-clear-filter"
                  type="button"
                  onClick={clearFilters}
                >
                  {t("admin.generated.creators.clear_719ea39")}
                </button>
              ) : (
                <button className="creator-clear-filter" type="button" disabled>
                  {t("admin.generated.creators.clear_719ea39")}
                </button>
              )}
            </div>
          </Form>
        </section>

        {selectedCreator ? (
          <section className="creator-admin-panel creator-referral-detail-panel creator-detail-redesign">
            <div className="creator-detail-page-heading">
              <div>
                <span className="creator-admin-eyebrow">
                  {t("admin.generated.creators.creator_detail_c545be9")}
                </span>
                <h2>{selectedDisplayName}</h2>
              </div>
              <Link className="creator-detail-back-button" to="/app/creators">
                <span aria-hidden="true">←</span>
                {t("admin.generated.creators.back_to_list_747f5bd")}
              </Link>
            </div>

            <article className="creator-detail-hero-card">
              <div className="creator-detail-hero-avatar" aria-hidden="true">
                {selectedAvatarUrl ? (
                  <img src={selectedAvatarUrl} alt="" />
                ) : (
                  <span>{creatorInitials(selectedDisplayName)}</span>
                )}
              </div>
              <div className="creator-detail-hero-copy">
                <div className="creator-detail-hero-title-row">
                  <h3>{selectedDisplayName}</h3>
                  <span className="creator-detail-hero-badge">
                    {selectedBannerStatus}
                  </span>
                </div>
                <dl className="creator-detail-meta-row">
                  <div>
                    <dt
                      aria-label={t("admin.generated.creators.created_accf40c")}
                    >
                      {t("admin.generated.creators.created_accf40c")}
                    </dt>
                    <dd>
                      {formatDate(
                        selectedCreator.submittedAt ||
                          selectedCreator.createdAt,
                        languageTag,
                        t("admin.common.notSubmitted"),
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt
                      aria-label={t(
                        "admin.generated.creators.collection_title_2ff5b36",
                      )}
                    >
                      {t("admin.generated.creators.title_768e0c1")}
                    </dt>
                    <dd>{selectedCollectionTitle}</dd>
                  </div>
                  <div>
                    <dt
                      aria-label={t(
                        "admin.generated.creators.collection_subtitle_2dfb9be",
                      )}
                    >
                      {t("admin.generated.creators.subtitle_e159d05")}
                    </dt>
                    <dd>{selectedCollectionSubtitle}</dd>
                  </div>
                </dl>
              </div>
            </article>

            <div className="creator-referral-detail-grid">
              <article className="creator-referral-section creator-banner-status-card">
                <div className="creator-referral-section-heading">
                  <span className="creator-detail-card-icon" aria-hidden="true">
                    {t("admin.generated.creators.image_0e76292")}
                  </span>
                  <div>
                    <h3>
                      {t("admin.generated.creators.collection_banner_a2454e6")}
                    </h3>
                    <p>
                      {t(
                        "admin.generated.creators.this_banner_is_displayed_on_the_creator_s_collection_p_252a1b3",
                      )}
                    </p>
                  </div>
                </div>
                {selectedCreator.marketplaceCollection ? (
                  <div className="creator-banner-status">
                    <div className="creator-banner-preview">
                      {selectedBannerUrl ? (
                        <img src={selectedBannerUrl} alt="" />
                      ) : (
                        <span className="creator-banner-empty-state">
                          <span
                            className="creator-banner-empty-icon"
                            aria-hidden="true"
                          >
                            {t("admin.generated.creators.image_0e76292")}
                          </span>
                          <strong>
                            {t(
                              "admin.generated.creators.no_banner_uploaded_4772c96",
                            )}
                          </strong>
                          <small>
                            {t(
                              "admin.generated.creators.upload_a_banner_to_personalize_this_creator_s_collecti_60d7270",
                            )}
                          </small>
                        </span>
                      )}
                    </div>
                    <dl className="creator-detail-list">
                      <dt>{t("admin.generated.creators.status_bae7d5b")}</dt>
                      <dd>
                        {selectedCreator.marketplaceCollection
                          .bannerImageUrl ? (
                          <span className="creator-referral-chip">
                            {t(
                              "admin.generated.creators.banner_configured_b06a7c5",
                            )}
                          </span>
                        ) : (
                          <span className="creator-referral-empty">
                            {t("admin.generated.creators.no_banner_24a84dd")}
                          </span>
                        )}
                      </dd>
                      <dt>{t("admin.generated.creators.title_768e0c1")}</dt>
                      <dd>
                        {selectedCreator.marketplaceCollection.bannerTitle ||
                          t("admin.common.notSet")}
                      </dd>
                      <dt>{t("admin.generated.creators.subtitle_e159d05")}</dt>
                      <dd>
                        {selectedCreator.marketplaceCollection.bannerSubtitle ||
                          t("admin.common.notSet")}
                      </dd>
                      <dt>{t("admin.generated.creators.updated_f2f8570")}</dt>
                      <dd>
                        {formatDateTime(
                          selectedCreator.marketplaceCollection.bannerUpdatedAt,
                          languageTag,
                          t("admin.common.notRecorded"),
                        )}
                      </dd>
                    </dl>
                  </div>
                ) : (
                  <p className="creator-referral-empty">
                    {t(
                      "admin.generated.creators.no_public_collection_yet_7c76111",
                    )}
                  </p>
                )}
              </article>
              <article className="creator-referral-section">
                <div className="creator-referral-section-heading">
                  <span
                    className="creator-detail-card-icon creator-detail-card-icon--purple"
                    aria-hidden="true"
                  >
                    {t("admin.generated.creators.bar_chart_62eda96")}
                  </span>
                  <div>
                    <h3>
                      {t("admin.generated.creators.earnings_summary_ac2fb76")}
                    </h3>
                    <p>
                      {t(
                        "admin.generated.creators.total_earnings_from_products_referrals_and_all_creator_28f8337",
                      )}
                    </p>
                  </div>
                </div>
                <div className="creator-referral-summary">
                  <span>
                    <strong>
                      {selectedUnifiedEarnings?.productEarnings || "0.00 kr"}
                    </strong>
                    <small>
                      {t("admin.generated.creators.product_earnings_e943d0a")}
                    </small>
                  </span>
                  <span>
                    <strong>
                      {selectedUnifiedEarnings?.referralEarnings || "0.00 kr"}
                    </strong>
                    <small>
                      {t("admin.generated.creators.referral_earnings_0b7f408")}
                    </small>
                  </span>
                  <span>
                    <strong>
                      {selectedUnifiedEarnings?.totalEarnings || "0.00 kr"}
                    </strong>
                    <small>
                      {t(
                        "admin.generated.creators.total_creator_earnings_f21ed37",
                      )}
                    </small>
                  </span>
                </div>
              </article>
              <article className="creator-referral-section">
                <div className="creator-referral-section-heading">
                  <span className="creator-detail-card-icon" aria-hidden="true">
                    {t("admin.generated.creators.group_64292b1")}
                  </span>
                  <div>
                    <h3>
                      {t(
                        "admin.generated.creators.referral_relationship_8c62ec5",
                      )}
                    </h3>
                    <p>
                      {t(
                        "admin.generated.creators.shows_who_referred_this_creator_or_if_they_joined_dire_9db177b",
                      )}
                    </p>
                  </div>
                </div>
                {selectedReferral.referrerId ? (
                  <dl className="creator-detail-list">
                    <dt>{t("admin.generated.creators.referred_by_b47f784")}</dt>
                    <dd>
                      <Link
                        to={`/app/creators?creator=${selectedReferral.referrerId}`}
                      >
                        {selectedReferral.referrerName ||
                          t("admin.common.unknownCreator")}
                      </Link>
                    </dd>
                    <dt>
                      {t("admin.generated.creators.referral_code_used_5791280")}
                    </dt>
                    <dd>
                      {selectedReferral.referralCodeSnapshot ||
                        t("admin.common.notRecorded")}
                    </dd>
                    <dt>
                      {t(
                        "admin.generated.creators.current_referrer_code_de8cdae",
                      )}
                    </dt>
                    <dd>
                      {selectedReferral.currentReferrerCode ||
                        t("admin.common.notAvailable")}
                    </dd>
                    <dt>{t("admin.generated.creators.stage_ca6d0e3")}</dt>
                    <dd>
                      {selectedReferral.status
                        ? text(titleCase(selectedReferral.status))
                        : t("admin.common.convertedCreatorRelationship")}
                    </dd>
                    <dt>{t("admin.generated.creators.captured_e3d85d3")}</dt>
                    <dd>{formatDateTime(selectedReferral.capturedAt, languageTag, t("admin.common.notRecorded"))}</dd>
                    <dt>{t("admin.generated.creators.converted_3120286")}</dt>
                    <dd>{formatDateTime(selectedReferral.convertedAt, languageTag, t("admin.common.notRecorded"))}</dd>
                  </dl>
                ) : (
                  <p className="creator-referral-empty creator-referral-empty-card">
                    <span aria-hidden="true">
                      {t("admin.generated.creators.account_tree_078199c")}
                    </span>
                    <strong>
                      {t("admin.generated.creators.direct_no_referral_e62b1d9")}
                    </strong>
                    <small>
                      {t(
                        "admin.generated.creators.this_creator_did_not_join_through_a_referrer_4f7d0ea",
                      )}
                    </small>
                  </p>
                )}
                {selectedReferral.inconsistent ? (
                  <p className="referral-warning">
                    {t(
                      "admin.generated.creators.referral_attribution_and_creator_relationship_disagree_d446695",
                    )}
                  </p>
                ) : null}
              </article>
              <article className="creator-referral-section">
                <div className="creator-referral-section-heading">
                  <span
                    className="creator-detail-card-icon creator-detail-card-icon--blue"
                    aria-hidden="true"
                  >
                    {t("admin.generated.creators.pie_chart_1822579")}
                  </span>
                  <div>
                    <h3>
                      {t("admin.generated.creators.referral_summary_3985097")}
                    </h3>
                    <p>
                      {t(
                        "admin.generated.creators.overview_of_creators_referred_by_this_creator_e5e4a5c",
                      )}
                    </p>
                  </div>
                </div>
                <div className="creator-referral-summary">
                  <span>
                    <strong>{selectedCreator._count.referredCreators}</strong>
                    <small>
                      {t(
                        "admin.generated.creators.total_referred_creators_ab03b14",
                      )}
                    </small>
                  </span>
                  {STATUSES.map((item) => (
                    <span key={item}>
                      <strong>{referralSummary[item] || 0}</strong>
                      <small>{t(STATUS_TAB_KEYS[item])}</small>
                    </span>
                  ))}
                </div>
              </article>
              <article className="creator-referral-section">
                <div className="creator-referral-section-heading">
                  <span className="creator-detail-card-icon" aria-hidden="true">
                    {t(
                      "admin.generated.creators.account_balance_wallet_74f82ee",
                    )}
                  </span>
                  <div>
                    <h3>
                      {t(
                        "admin.generated.creators.referrer_financial_summary_9f7ffd3",
                      )}
                    </h3>
                    <p>
                      {t(
                        "admin.generated.creators.financial_details_related_to_the_referrer_s_commission_9c0631d",
                      )}
                    </p>
                  </div>
                </div>
                <div className="creator-referral-summary">
                  <span>
                    <strong>
                      {totalsLabel(
                        selectedReferralFinancials?.summary.totals,
                        "original",
                      )}
                    </strong>
                    <small>
                      {t("admin.generated.creators.original_2_9831b23")}
                    </small>
                  </span>
                  <span>
                    <strong>
                      {totalsLabel(
                        selectedReferralFinancials?.summary.totals,
                        "adjustments",
                      )}
                    </strong>
                    <small>
                      {t("admin.generated.creators.refund_adjustments_6e89615")}
                    </small>
                  </span>
                  <span>
                    <strong>
                      {totalsLabel(
                        selectedReferralFinancials?.summary.totals,
                        "final",
                      )}
                    </strong>
                    <small>
                      {t("admin.generated.creators.final_entitlement_7d7767e")}
                    </small>
                  </span>
                </div>
              </article>
              <article className="creator-referral-section">
                <div className="creator-referral-section-heading">
                  <span
                    className="creator-detail-card-icon creator-detail-card-icon--blue"
                    aria-hidden="true"
                  >
                    {t("admin.generated.creators.description_cb32914")}
                  </span>
                  <div>
                    <h3>
                      {t(
                        "admin.generated.creators.referral_generated_for_referrer_81cba86",
                      )}
                    </h3>
                    <p>
                      {t(
                        "admin.generated.creators.financials_generated_for_the_referrer_from_this_creato_18717b8",
                      )}
                    </p>
                  </div>
                </div>
                {selectedReferral.referrerId ? (
                  <div className="creator-referral-summary">
                    <span>
                      <strong>
                        {totalsLabel(
                          selectedGeneratedFinancials?.summary.totals,
                          "original",
                        )}
                      </strong>
                      <small>
                        {t("admin.generated.creators.original_2_9831b23")}
                      </small>
                    </span>
                    <span>
                      <strong>
                        {totalsLabel(
                          selectedGeneratedFinancials?.summary.totals,
                          "adjustments",
                        )}
                      </strong>
                      <small>
                        {t(
                          "admin.generated.creators.refund_adjustments_6e89615",
                        )}
                      </small>
                    </span>
                    <span>
                      <strong>
                        {totalsLabel(
                          selectedGeneratedFinancials?.summary.totals,
                          "final",
                        )}
                      </strong>
                      <small>
                        {t(
                          "admin.generated.creators.final_entitlement_7d7767e",
                        )}
                      </small>
                    </span>
                  </div>
                ) : (
                  <p className="creator-referral-empty creator-referral-empty-card">
                    <span aria-hidden="true">
                      {t("admin.generated.creators.description_cb32914")}
                    </span>
                    <strong>
                      {t(
                        "admin.generated.creators.direct_creators_do_not_generate_referrer_financials_92fc9cd",
                      )}
                    </strong>
                    <small>
                      {t(
                        "admin.generated.creators.this_creator_joined_directly_and_does_not_generate_fin_f459d94",
                      )}
                    </small>
                  </p>
                )}
              </article>
            </div>
            {selectedReferralFinancials?.rows.length ? (
              <div className="creator-referral-section">
                <h3>
                  {t(
                    "admin.generated.creators.recent_referral_earnings_ff47494",
                  )}
                </h3>
                <div className="creator-table-wrap creator-referral-table-wrap">
                  <table className="creator-table creator-referral-table">
                    <thead>
                      <tr>
                        <th scope="col">
                          {t(
                            "admin.generated.creators.referred_creator_e2793bc",
                          )}
                        </th>
                        <th scope="col">
                          {t("admin.generated.creators.creatorsale_8289a85")}
                        </th>
                        <th scope="col">
                          {t("admin.generated.creators.original_c0a8060")}
                        </th>
                        <th scope="col">
                          {t("admin.generated.creators.adjustments_ce5b2f7")}
                        </th>
                        <th scope="col">
                          {t("admin.generated.creators.final_672b22c")}
                        </th>
                        <th scope="col">
                          {t("admin.generated.creators.status_bae7d5b")}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedReferralFinancials.rows.map((earning) => (
                        <tr key={earning.id}>
                          <td data-label={t("admin.generated.creators.referred_creator_e2793bc")}>
                            {earning.referredCreator?.displayName ||
                              t("admin.common.unknownCreator")}
                          </td>
                          <td data-label={t("admin.generated.creators.creatorsale_8289a85")}>
                            {earning.creatorSale?.id || earning.shopifyOrderId}
                          </td>
                          <td data-label={t("admin.generated.creators.original_c0a8060")}>
                            {earning.originalReferral}
                          </td>
                          <td data-label={t("admin.generated.creators.adjustments_ce5b2f7")}>
                            {earning.adjustmentsTotal}
                          </td>
                          <td data-label={t("admin.generated.creators.final_672b22c")}>{earning.finalEntitlement}</td>
                          <td data-column="Status" data-label={t("admin.generated.creators.status_bae7d5b")}>
                            <span className="creator-referral-chip">
                              {text(titleCase(earning.status))}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : null}
            <div className="creator-referral-section">
              <h3>{t("admin.generated.creators.referred_creators_866cf1d")}</h3>
              {referredCreators.length ? (
                <div className="creator-table-wrap creator-referral-table-wrap">
                  <table className="creator-table creator-referral-table">
                    <thead>
                      <tr>
                        <th scope="col">
                          {t("admin.generated.creators.creator_817b79b")}
                        </th>
                        <th scope="col">
                          {t("admin.generated.creators.status_bae7d5b")}
                        </th>
                        <th scope="col">
                          {t(
                            "admin.generated.creators.referral_code_used_5791280",
                          )}
                        </th>
                        <th scope="col">
                          {t("admin.generated.creators.captured_e3d85d3")}
                        </th>
                        <th scope="col">
                          {t("admin.generated.creators.converted_3120286")}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {referredCreators.map((creator) => (
                        <tr key={creator.id}>
                          <td data-column="Creator" data-label={t("admin.generated.creators.creator_817b79b")}>
                            <Link to={`/app/creators?creator=${creator.id}`}>
                              {creator.displayName ||
                                t("admin.common.unnamedCreator")}
                            </Link>
                          </td>
                          <td data-column="Status" data-label={t("admin.generated.creators.status_bae7d5b")}>
                            <StatusBadge status={creator.status} />
                          </td>
                          <td data-label={t("admin.generated.creators.referral_code_used_5791280")}>
                            {creator.attribution?.referralCodeSnapshot ||
                              t("admin.common.notRecorded")}
                          </td>
                          <td data-label={t("admin.generated.creators.captured_e3d85d3")}>
                            {formatDateTime(creator.attribution?.capturedAt, languageTag, t("admin.common.notRecorded"))}
                          </td>
                          <td data-label={t("admin.generated.creators.converted_3120286")}>
                            {formatDateTime(creator.attribution?.convertedAt, languageTag, t("admin.common.notRecorded"))}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="creator-referral-empty">
                  {t(
                    "admin.generated.creators.no_referred_creators_yet_b118bc6",
                  )}
                </p>
              )}
            </div>
          </section>
        ) : null}

        <section className="creator-admin-panel">
          {creators.length ? (
            <div className="creator-table-wrap">
              <table className="creator-table creator-directory-table">
                <thead>
                  <tr>
                    <th scope="col">
                      {t("admin.generated.creators.creator_817b79b")}
                    </th>
                    <th scope="col">
                      {t("admin.generated.creators.status_bae7d5b")}
                    </th>
                    <th scope="col">
                      {t("admin.generated.creators.referred_by_b47f784")}
                    </th>
                    <th scope="col">
                      {t("admin.generated.creators.presence_89a8a33")}
                    </th>
                    <th scope="col">
                      {t("admin.generated.creators.joined_43a1c62")}
                    </th>
                    <th scope="col">
                      {t("admin.generated.creators.activity_81c0d91")}
                    </th>
                    <th scope="col">
                      {t("admin.generated.creators.actions_c3cd636")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {creators.map((creator) => {
                    const socialLinks = parseJsonList(creator.socialLinksJson);
                    const profileUrl =
                      creator.primaryProfileUrl ||
                      creator.portfolioUrl ||
                      socialLinks[0] ||
                      "";
                    const avatarUrl = safeAvatarUrl(creator.profileImageUrl);
                    const displayName =
                      creator.displayName ||
                      creator.legalName ||
                      t("admin.common.unnamedCreator");
                    const canOpenProfile = profileUrl.startsWith("https://");
                    const hasCollectionBanner = Boolean(
                      creator.marketplaceCollection?.bannerImageUrl,
                    );
                    const rowPresentation = creatorRowPresentation(
                      creator.status,
                    );
                    return (
                      <Fragment key={creator.id}>
                        <tr className={rowPresentation.rowClassName}>
                          <td data-column="Creator" data-label={t("admin.generated.creators.creator_817b79b")}>
                            <div className="creator-table-profile">
                              <span
                                className="creator-avatar-fallback"
                                aria-hidden="true"
                              >
                                {creatorInitials(displayName)}
                              </span>
                              {avatarUrl ? (
                                <img
                                  src={avatarUrl}
                                  alt=""
                                  onError={(event) => {
                                    event.currentTarget
                                      .closest(".creator-table-profile")
                                      ?.classList.add(
                                        "creator-avatar--fallback",
                                      );
                                  }}
                                />
                              ) : null}
                              <div>
                                <strong>{displayName}</strong>
                                <small>@{creator.handle}</small>
                              </div>
                            </div>
                          </td>
                          <td data-column="Status" data-label={t("admin.generated.creators.status_bae7d5b")}>
                            <StatusBadge status={creator.status} />
                            {creator.rejectionReason && (
                              <small>{creator.rejectionReason}</small>
                            )}
                            {creator.suspensionReason && (
                              <small>{creator.suspensionReason}</small>
                            )}
                          </td>
                          <td data-label={t("admin.generated.creators.referred_by_b47f784")}>
                            {creator.referralInfo.referrerId ? (
                              <div className="creator-referral-cell">
                                <Link
                                  to={`/app/creators?creator=${creator.referralInfo.referrerId}`}
                                >
                                  {creator.referralInfo.referrerName ||
                                    t("admin.common.unknownCreator")}
                                </Link>
                                <small>
                                  {creator.referralInfo.referralCodeSnapshot ||
                                    creator.referralInfo.currentReferrerCode ||
                                    t("admin.common.codeNotRecorded")}
                                </small>
                                {creator.referralInfo.inconsistent ? (
                                  <span className="creator-referral-chip creator-referral-chip--warning">
                                    {t(
                                      "admin.generated.creators.check_4b5e84b",
                                    )}
                                  </span>
                                ) : (
                                  <span className="creator-referral-chip">
                                    {creator.referralInfo.status
                                      ? text(titleCase(creator.referralInfo.status))
                                      : t("admin.common.converted")}
                                  </span>
                                )}
                              </div>
                            ) : (
                              <span className="creator-referral-empty">
                                {t("admin.generated.creators.direct_bc81524")}
                              </span>
                            )}
                          </td>
                          <td data-label={t("admin.generated.creators.presence_89a8a33")}>
                            <div className="creator-presence-cell">
                              <span
                                className={`creator-presence-icon creator-presence-icon--${
                                  creator.primaryPlatform
                                    ? socialPlatformKey(creator.primaryPlatform)
                                    : "web"
                                }`}
                                aria-hidden="true"
                              />
                              <div>
                                <strong>
                                  {creator.primaryPlatform ||
                                    t("admin.common.notProvided")}
                                </strong>
                                {canOpenProfile ? (
                                  <a
                                    className="creator-table-link"
                                    href={profileUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    {t(
                                      "admin.generated.creators.view_profile_b98795a",
                                    )}
                                  </a>
                                ) : (
                                  <small>
                                    {t(
                                      "admin.generated.creators.add_profile_b8e7f05",
                                    )}
                                  </small>
                                )}
                                <small>
                                  {hasCollectionBanner
                                    ? t("admin.generated.creators.banner_configured_b06a7c5")
                                    : t("admin.generated.creators.no_banner_24a84dd")}
                                </small>
                              </div>
                            </div>
                          </td>
                          <td data-label={t("admin.generated.creators.joined_43a1c62")}>
                            <span>
                              {formatDate(
                                creator.submittedAt || creator.createdAt,
                                languageTag,
                                t("admin.common.notSubmitted"),
                              )}
                            </span>
                            <small>
                              {creator.emailSnapshot ||
                                t("admin.common.noEmailSnapshot")}
                            </small>
                          </td>
                          <td data-column="Activity" data-label={t("admin.generated.creators.activity_81c0d91")}>
                            <div className="creator-activity-metrics">
                              <span>
                                <strong>
                                  {creator._count.creatorProducts}
                                </strong>
                                <small>
                                  {t(
                                    "admin.generated.creators.products_fe0a091",
                                  )}
                                </small>
                              </span>
                              <span>
                                <strong>{creator._count.submissions}</strong>
                                <small>
                                  {t(
                                    "admin.generated.creators.submissions_d6f33c1",
                                  )}
                                </small>
                              </span>
                            </div>
                          </td>
                          <td data-column="Actions" data-label={t("admin.generated.creators.actions_c3cd636")}>
                            <div
                              className={rowPresentation.actionGroupClassName}
                            >
                              {rowPresentation.showInlineActions ? (
                                <>
                                  {creator.status !== "SUSPENDED" ? (
                                    <Link
                                      className="creator-view-button"
                                      to={`/app/creators?creator=${creator.id}`}
                                    >
                                      {rowPresentation.primaryActionLabel}
                                    </Link>
                                  ) : null}
                                  {creator.status === "SUSPENDED" ? (
                                    <Form
                                      method="post"
                                      className="creator-table-action creator-table-action--activate"
                                    >
                                      <input
                                        type="hidden"
                                        name="creatorId"
                                        value={creator.id}
                                      />
                                      <SubmitButton
                                        name="intent"
                                        value="REACTIVATE"
                                        confirmMessage={t(
                                          "admin.creators.reactivateConfirm",
                                        )}
                                      >
                                        {t(
                                          "admin.generated.creators.reactivate_cd28a17",
                                        )}
                                      </SubmitButton>
                                    </Form>
                                  ) : null}
                                  {creator.status === "APPROVED" ? (
                                    <details className="creator-more-menu">
                                      <summary
                                        aria-label={t("admin.creators.moreActions", {
                                          name: displayName,
                                        })}
                                      />
                                      <div className="creator-more-panel">
                                        {!creator.welcomeEmailSentAt ? (
                                          <Form
                                            method="post"
                                            className="creator-table-action"
                                          >
                                            <input
                                              type="hidden"
                                              name="creatorId"
                                              value={creator.id}
                                            />
                                            <SubmitButton
                                              name="intent"
                                              value="SEND_WELCOME_EMAIL"
                                              confirmMessage={t(
                                                "admin.creators.sendWelcomeEmailConfirm",
                                                {
                                                  recipient:
                                                    creator.emailSnapshot ||
                                                    t("admin.common.thisCreator"),
                                                },
                                              )}
                                            >
                                              {t(
                                                "admin.generated.creators.send_welcome_email_a7dc90e",
                                              )}
                                            </SubmitButton>
                                          </Form>
                                        ) : (
                                          <span className="creator-table-subtext">
                                            {t(
                                              "admin.generated.creators.welcome_email_sent_fb231c3",
                                            )}
                                            {formatDateTime(
                                              creator.welcomeEmailSentAt,
                                              languageTag,
                                              t("admin.common.notRecorded"),
                                            )}
                                          </span>
                                        )}
                                        <Form
                                          method="post"
                                          className="creator-table-action"
                                        >
                                          <input
                                            type="hidden"
                                            name="creatorId"
                                            value={creator.id}
                                          />
                                          <input
                                            name="reason"
                                            placeholder={t(
                                              "admin.generated.creators.optional_deactivation_reason_4d3e876",
                                            )}
                                          />
                                          <SubmitButton
                                            name="intent"
                                            value="SUSPEND"
                                            confirmMessage={t(
                                              "admin.creators.deactivateConfirm",
                                            )}
                                          >
                                            {t(
                                              "admin.generated.creators.deactivate_d65ded9",
                                            )}
                                          </SubmitButton>
                                        </Form>
                                        <CreatorPermanentDeleteForm
                                          creatorId={creator.id}
                                        />
                                      </div>
                                    </details>
                                  ) : creator.status === "REJECTED" ? (
                                    <details className="creator-more-menu">
                                      <summary
                                        aria-label={t("admin.creators.moreActions", {
                                          name: displayName,
                                        })}
                                      />
                                      <div className="creator-more-panel">
                                        <span className="creator-table-subtext">
                                          {t(
                                            "admin.generated.creators.waiting_for_creator_resubmission_b4a3e04",
                                          )}
                                        </span>
                                        <CreatorPermanentDeleteForm
                                          creatorId={creator.id}
                                        />
                                      </div>
                                    </details>
                                  ) : creator.status === "SUSPENDED" ? (
                                    <details className="creator-more-menu">
                                      <summary
                                        aria-label={t("admin.creators.moreActions", {
                                          name: displayName,
                                        })}
                                      />
                                      <div className="creator-more-panel">
                                        <Link
                                          className="creator-menu-link"
                                          to={`/app/creators?creator=${creator.id}`}
                                        >
                                          {t(
                                            "admin.generated.creators.view_profile_b98795a",
                                          )}
                                        </Link>
                                        <CreatorPermanentDeleteForm
                                          creatorId={creator.id}
                                        />
                                      </div>
                                    </details>
                                  ) : null}
                                </>
                              ) : (
                                <span className="creator-pending-decision-pill">
                                  {t(
                                    "admin.generated.creators.review_required_c77ff1a",
                                  )}
                                </span>
                              )}
                            </div>
                          </td>
                        </tr>
                        {rowPresentation.showPendingReviewPanel ? (
                          <tr className="creator-pending-review-row">
                            <td colSpan={7}>
                              <section
                                className="creator-pending-review-card"
                                aria-label={t(
                                  "admin.creators.reviewApplication",
                                  { name: displayName },
                                )}
                              >
                                <div className="creator-pending-review-copy">
                                  <span
                                    className="creator-pending-review-icon"
                                    aria-hidden="true"
                                  />
                                  <div>
                                    <span className="creator-pending-review-eyebrow">
                                      {t(
                                        "admin.generated.creators.pending_application_0accd21",
                                      )}
                                    </span>
                                    <strong>
                                      {t(
                                        "admin.generated.creators.application_ready_for_review_49d75a9",
                                      )}
                                    </strong>
                                    <p>
                                      {t(
                                        "admin.generated.creators.check_4b5e84b",
                                      )}
                                      {displayName}
                                      {t(
                                        "admin.generated.creators.s_application_details_before_approving_creator_access_dbb512c",
                                      )}
                                    </p>
                                    <div className="creator-pending-review-meta">
                                      <span>
                                        {t(
                                          "admin.generated.creators.submitted_2e00359",
                                        )}
                                        {formatDate(
                                          creator.submittedAt ||
                                            creator.createdAt,
                                          languageTag,
                                          t("admin.common.notSubmitted"),
                                        )}
                                      </span>
                                      <span>
                                        {creator.emailSnapshot ||
                                          t("admin.common.noEmailSnapshot")}
                                      </span>
                                      <span>
                                        {creator.primaryPlatform ||
                                          "No social platform"}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                                <div className="creator-pending-review-actions">
                                  <Link
                                    className="creator-pending-review-button"
                                    to={`/app/creators?creator=${creator.id}`}
                                  >
                                    {rowPresentation.primaryActionLabel}
                                  </Link>
                                  <Form
                                    method="post"
                                    className="creator-pending-approve-form"
                                  >
                                    <input
                                      type="hidden"
                                      name="creatorId"
                                      value={creator.id}
                                    />
                                    <SubmitButton name="intent" value="APPROVE">
                                      {t(
                                        "admin.generated.creators.approve_creator_fb78a3d",
                                      )}
                                    </SubmitButton>
                                  </Form>
                                  <details className="creator-pending-reject-menu">
                                    <summary>
                                      {t(
                                        "admin.generated.creators.reject_2b03b59",
                                      )}
                                    </summary>
                                    <Form
                                      method="post"
                                      className="creator-pending-reject-panel"
                                    >
                                      <input
                                        type="hidden"
                                        name="creatorId"
                                        value={creator.id}
                                      />
                                      <label>
                                        {t(
                                          "admin.generated.creators.rejection_reason_ee59042",
                                        )}
                                        <input
                                          name="reason"
                                          placeholder={t(
                                            "admin.generated.creators.enter_a_reason_6c557b0",
                                          )}
                                          required
                                          minLength={3}
                                        />
                                      </label>
                                      <SubmitButton
                                        name="intent"
                                        value="REJECT"
                                      >
                                        {t(
                                          "admin.generated.creators.reject_application_8f9b9d9",
                                        )}
                                      </SubmitButton>
                                    </Form>
                                  </details>
                                </div>
                              </section>
                            </td>
                          </tr>
                        ) : null}
                      </Fragment>
                    );
                  })}
                </tbody>
              </table>
              <footer className="creator-table-footer">
                <span>
                  {t("admin.generated.creators.showing_163d817")}
                  {pagination.start}
                  {t("admin.generated.creators.to_4374aae")}
                  {pagination.end}
                  {t("admin.generated.creators.of_de04fa0")}
                  {pagination.total}
                  {t("admin.generated.creators.creators_1f94421")}
                </span>
                <div className="creator-pagination">
                  <button
                    className="creator-pagination-button creator-pagination-button--prev"
                    type="button"
                    disabled={pagination.page <= 1}
                    onClick={() => setCreatorPage(pagination.page - 1)}
                    aria-label={t(
                      "admin.generated.creators.previous_page_81f5471",
                    )}
                  />
                  {creatorPages.map((page) => (
                    <button
                      key={page}
                      className={`creator-pagination-number${page === pagination.page ? " is-active" : ""}`}
                      type="button"
                      onClick={() => setCreatorPage(page)}
                      aria-label={t("admin.creators.page", { page })}
                      aria-current={
                        page === pagination.page ? "page" : undefined
                      }
                    >
                      {page}
                    </button>
                  ))}
                  <button
                    className="creator-pagination-button creator-pagination-button--next"
                    type="button"
                    disabled={pagination.page >= pagination.totalPages}
                    onClick={() => setCreatorPage(pagination.page + 1)}
                    aria-label={t("admin.generated.creators.next_page_4bfc194")}
                  />
                </div>
                <label className="creator-page-size">
                  <select
                    aria-label={t(
                      "admin.generated.creators.creators_per_page_2f5360f",
                    )}
                    value={pagination.pageSize}
                    onChange={(event) =>
                      setCreatorPageSize(event.currentTarget.value)
                    }
                  >
                    {pagination.pageSizeOptions.map((size) => (
                      <option value={size} key={size}>
                        {size} / page
                      </option>
                    ))}
                  </select>
                </label>
              </footer>
            </div>
          ) : (
            <div className="dashboard-empty">
              <strong>
                {t("admin.generated.creators.no_creators_found_b5aeb19")}
              </strong>
              <span>
                {t(
                  "admin.generated.creators.try_another_status_or_search_term_df222b8",
                )}
              </span>
            </div>
          )}
        </section>
      </div>
    </s-page>
  );
}

export function ErrorBoundary() {
  const { t } = useLocalization();
  return (
    <SafeAdminError
      heading={t("admin.generated.creators.creators_unavailable_b370d19")}
    />
  );
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
