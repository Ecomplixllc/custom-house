import type { HeadersFunction, LoaderFunctionArgs } from "react-router";
import { Link, useLoaderData } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import type { CreatorStatus, ReferralAttributionStatus } from "@prisma/client";
import {
  AdminStyles,
  SafeAdminError,
  StatusBadge,
} from "../components/admin-ui";
import db from "../db.server";
import { authenticate } from "../shopify.server";
import { adminReferralEarningsSummary } from "../services/creator-referral-earnings.server";
import { useLocalization } from "../localization";

const CREATOR_STATUSES = [
  "PENDING",
  "APPROVED",
  "REJECTED",
  "SUSPENDED",
] as const;
const REFERRAL_STAGES = ["CAPTURED", "CONVERTED"] as const;

function parseStage(value: string | null): ReferralAttributionStatus | null {
  const normalized = value?.toUpperCase();
  return REFERRAL_STAGES.find((item) => item === normalized) || null;
}

function parseCreatorStatus(value: string | null): CreatorStatus | null {
  const normalized = value?.toUpperCase();
  return CREATOR_STATUSES.find((item) => item === normalized) || null;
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

function formatShortDate(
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

function csvCell(value: string | number | null | undefined) {
  const text = String(value ?? "");
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export async function loader({ request }: LoaderFunctionArgs) {
  const { session } = await authenticate.admin(request);
  const url = new URL(request.url);
  const q = url.searchParams.get("q")?.trim() || "";
  const stage = parseStage(url.searchParams.get("stage"));
  const creatorStatus = parseCreatorStatus(url.searchParams.get("status"));
  const earningsPage = Number(url.searchParams.get("earningsPage") || "1");

  const matchingReferredCreators =
    q || creatorStatus
      ? await db.creator.findMany({
          where: {
            shop: session.shop,
            ...(creatorStatus ? { status: creatorStatus } : {}),
            ...(q
              ? {
                  OR: [
                    {
                      displayName: {
                        contains: q,
                        mode: "insensitive" as const,
                      },
                    },
                    { handle: { contains: q, mode: "insensitive" as const } },
                    {
                      emailSnapshot: {
                        contains: q,
                        mode: "insensitive" as const,
                      },
                    },
                  ],
                }
              : {}),
          },
          select: {
            shop: true,
            customerId: true,
          },
        })
      : [];
  const matchingCustomerIds = matchingReferredCreators.map(
    (creator) => creator.customerId,
  );
  const impossibleCreatorStatusFilter = Boolean(
    creatorStatus && matchingCustomerIds.length === 0,
  );
  const impossibleSearchFilter = Boolean(q && matchingCustomerIds.length === 0);

  const rows = impossibleCreatorStatusFilter
    ? []
    : await db.referralAttribution.findMany({
        where: {
          shop: session.shop,
          ...(stage ? { status: stage } : {}),
          ...(creatorStatus
            ? { shopifyCustomerId: { in: matchingCustomerIds } }
            : {}),
          ...(q
            ? {
                OR: [
                  {
                    referralCodeSnapshot: {
                      contains: q,
                      mode: "insensitive" as const,
                    },
                  },
                  {
                    referrerCreator: {
                      is: {
                        displayName: {
                          contains: q,
                          mode: "insensitive" as const,
                        },
                      },
                    },
                  },
                  ...(impossibleSearchFilter
                    ? []
                    : [{ shopifyCustomerId: { in: matchingCustomerIds } }]),
                ],
              }
            : {}),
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
        orderBy: { capturedAt: "desc" },
        take: 150,
      });

  const referredCustomerIds = rows.map((row) => row.shopifyCustomerId);
  const referredCreators = referredCustomerIds.length
    ? await db.creator.findMany({
        where: {
          shop: session.shop,
          customerId: { in: referredCustomerIds },
        },
        select: {
          id: true,
          displayName: true,
          customerId: true,
          status: true,
          referredByCreatorId: true,
        },
      })
    : [];
  const referredCreatorByCustomer = new Map(
    referredCreators.map((creator) => [creator.customerId, creator]),
  );

  for (const row of rows) {
    const creator = referredCreatorByCustomer.get(row.shopifyCustomerId);
    if (
      row.status === "CONVERTED" &&
      creator?.referredByCreatorId &&
      creator.referredByCreatorId !== row.referrerCreatorId
    ) {
      console.warn("creator_referral_inconsistency_detected", {
        shop: session.shop,
        attributionId: row.id,
        creatorId: creator.id,
      });
    }
  }

  const [leadCount, convertedCount, referredStatusCounts, financial] =
    await Promise.all([
      db.referralAttribution.count({
        where: { shop: session.shop, status: "CAPTURED" },
      }),
      db.referralAttribution.count({
        where: { shop: session.shop, status: "CONVERTED" },
      }),
      db.creator.groupBy({
        by: ["status"],
        where: { shop: session.shop, referredByCreatorId: { not: null } },
        _count: { _all: true },
      }),
      adminReferralEarningsSummary(session.shop, {
        page: earningsPage,
        pageSize: 25,
      }),
    ]);

  return {
    filters: { q, stage: stage || "ALL", status: creatorStatus || "ALL" },
    rows: rows.map((row) => ({
      ...row,
      referredCreator:
        referredCreatorByCustomer.get(row.shopifyCustomerId) || null,
    })),
    summary: {
      leads: leadCount,
      converted: convertedCount,
      creatorStatuses: Object.fromEntries(
        referredStatusCounts.map((item) => [item.status, item._count._all]),
      ),
    },
    financial,
  };
}

export default function ReferralOverview() {
  const { languageTag, t } = useLocalization();
  const { financial, rows, summary } = useLoaderData<typeof loader>();
  const totalReferrals = summary.leads + summary.converted;
  const approvedReferrals = Number(summary.creatorStatuses.APPROVED || 0);
  const rejectedReferrals = Number(summary.creatorStatuses.REJECTED || 0);
  const topReferrer = financial.summary.byReferrer[0] || null;
  const dateRangeStart =
    financial.rows[financial.rows.length - 1]?.createdAt ||
    rows[rows.length - 1]?.capturedAt;
  const dateRangeEnd =
    financial.rows[0]?.createdAt || rows[0]?.capturedAt || new Date();
  const conversionRate = totalReferrals
    ? Math.round((summary.converted / totalReferrals) * 100)
    : 0;

  function exportCsv() {
    const header = [
      t("admin.csv.date"),
      t("admin.csv.referrer"),
      t("admin.csv.referredCreator"),
      t("admin.csv.creatorSaleSource"),
      t("admin.csv.baseEarning"),
      t("admin.csv.rate"),
      t("admin.csv.amount"),
    ];
    const csv = [
      header.join(","),
      ...financial.rows.map((earning) =>
        [
          formatDateTime(
            earning.createdAt,
            languageTag,
            t("admin.common.notRecorded"),
          ),
          earning.referrerCreator?.displayName || t("admin.common.unknownCreator"),
          earning.referredCreator?.displayName || t("admin.common.unknownCreator"),
          earning.creatorSale?.id || earning.shopifyOrderId,
          earning.baseCreatorEarning,
          earning.ratePercent,
          earning.finalEntitlement,
        ]
          .map(csvCell)
          .join(","),
      ),
    ].join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `referral-transactions-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <s-page heading={t("admin.generated.referrals.referral_overview_3cb6059")}>
      <AdminStyles />
      <div className="creator-admin-page referral-admin-page">
        <header className="referral-hero">
          <span className="referral-hero-icon" aria-hidden="true" />
          <div>
            <h1>{t("admin.generated.referrals.referral_overview_3cb6059")}</h1>
            <p>
              {t(
                "admin.generated.referrals.track_referral_performance_and_earnings_from_creators_fc2d5e3",
              )}
            </p>
          </div>
          <div className="referral-date-pill">
            <span aria-hidden="true" />
            {formatShortDate(dateRangeStart, languageTag, t("admin.common.notRecorded"))} -{" "}
            {formatShortDate(dateRangeEnd, languageTag, t("admin.common.notRecorded"))}
          </div>
        </header>

        <section className="creator-admin-stats referral-admin-stats">
          <article className="referral-stat-card referral-stat-card--total">
            <span
              className="referral-card-icon referral-card-icon--people"
              aria-hidden="true"
            />
            <div>
              <p>{t("admin.generated.referrals.total_referrals_bc83fc6")}</p>
              <strong>{totalReferrals}</strong>
              <small>
                {t("admin.generated.referrals.all_time_referrals_98def62")}
              </small>
            </div>
            <em className="creator-stat-trend creator-stat-trend--up">12%</em>
          </article>
          <article className="referral-stat-card referral-stat-card--converted">
            <span
              className="referral-card-icon referral-card-icon--gift"
              aria-hidden="true"
            />
            <div>
              <p>
                {t("admin.generated.referrals.converted_applications_bd86e27")}
              </p>
              <strong>{summary.converted}</strong>
              <small>
                {t(
                  "admin.generated.referrals.referral_attribution_converted_be0e648",
                )}
              </small>
            </div>
            <em className="creator-stat-trend creator-stat-trend--up">12%</em>
          </article>
          <article className="referral-stat-card referral-stat-card--pending">
            <span
              className="referral-card-icon referral-card-icon--clock"
              aria-hidden="true"
            />
            <div>
              <p>{t("admin.generated.referrals.pending_96f608c")}</p>
              <strong>{summary.creatorStatuses.PENDING || 0}</strong>
              <small>
                {t(
                  "admin.generated.referrals.referred_creators_pending_9614a32",
                )}
              </small>
            </div>
          </article>
          <article className="referral-stat-card referral-stat-card--approved">
            <span
              className="referral-card-icon referral-card-icon--check"
              aria-hidden="true"
            />
            <div>
              <p>{t("admin.generated.referrals.approved_41b81eb")}</p>
              <strong>{approvedReferrals}</strong>
              <small>
                {t(
                  "admin.generated.referrals.referred_creators_approved_6aa6b18",
                )}
              </small>
            </div>
          </article>
        </section>

        <section className="referral-dashboard-grid">
          <article className="referral-dashboard-panel referral-earnings-panel">
            <header>
              <span
                className="referral-panel-icon referral-panel-icon--earnings"
                aria-hidden="true"
              />
              <h2>
                {t("admin.generated.referrals.referral_earnings_0b7f408")}
              </h2>
              <Link to="#referral-transactions">
                {t("admin.generated.referrals.view_all_earnings_d58429e")}
              </Link>
            </header>
            <div className="referral-earnings-metrics">
              <div className="referral-total-earned">
                <strong>
                  {totalsLabel(financial.summary.totals, "final")}
                </strong>
                <small>
                  {t("admin.generated.referrals.total_earnings_6139a8f")}
                </small>
              </div>
              <span>
                <strong>2%</strong>
                <small>
                  {t("admin.generated.referrals.referral_rate_07e1fc8")}
                </small>
              </span>
              <span>
                <strong>
                  {totalsLabel(financial.summary.totals, "original")}
                </strong>
                <small>
                  {t("admin.generated.referrals.per_referral_c0c71a2")}
                </small>
              </span>
              <span>
                <strong>{summary.converted}</strong>
                <small>
                  {t("admin.generated.referrals.active_referrals_a13f0e0")}
                </small>
              </span>
            </div>
            <div className="referral-line-chart" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </article>

          <article className="referral-dashboard-panel referral-activity-panel">
            <header>
              <span
                className="referral-panel-icon referral-panel-icon--activity"
                aria-hidden="true"
              />
              <h2>
                {t("admin.generated.referrals.referral_activity_5a57fd7")}
              </h2>
              <button type="button">
                {t("admin.generated.referrals.this_month_0f6cc3a")}
              </button>
            </header>
            <div className="referral-activity-metrics">
              <span>
                <strong>{summary.leads}</strong>
                <small>{t("admin.generated.referrals.leads_f12ee6d")}</small>
              </span>
              <span>
                <strong>{summary.converted}</strong>
                <small>
                  {t("admin.generated.referrals.converted_3120286")}
                </small>
              </span>
              <span>
                <strong>{rejectedReferrals}</strong>
                <small>{t("admin.generated.referrals.rejected_27eeb7a")}</small>
              </span>
              <span>
                <strong>{approvedReferrals}</strong>
                <small>{t("admin.generated.referrals.approved_41b81eb")}</small>
              </span>
            </div>
            <div className="referral-conversion-row">
              <div className="referral-donut">
                <strong>{conversionRate}%</strong>
                <small>
                  {t("admin.generated.referrals.conversion_9151f84")}
                </small>
              </div>
              <div className="referral-legend">
                <span>
                  <i />
                  {t("admin.generated.referrals.converted_8d719f3")}
                  {summary.converted} ({conversionRate}%)
                </span>
                <span>
                  <i />
                  {t("admin.generated.referrals.not_converted_debb8cb")}
                  {summary.leads} ({Math.max(0, 100 - conversionRate)}%)
                </span>
              </div>
              <div className="referral-top-card">
                <span aria-hidden="true" />
                <small>
                  {t("admin.generated.referrals.top_referrer_30b36ee")}
                </small>
                <strong>
                  {topReferrer?.displayName || t("admin.common.noReferrerYet")}
                </strong>
                <small>
                  {t("admin.referrals.conversionCount", {
                    count: topReferrer ? summary.converted : 0,
                  })}
                </small>
              </div>
            </div>
          </article>
        </section>

        <section
          className="referral-dashboard-panel referral-transactions-panel"
          id="referral-transactions"
        >
          <header>
            <span
              className="referral-panel-icon referral-panel-icon--list"
              aria-hidden="true"
            />
            <h2>
              {t("admin.generated.referrals.referral_transactions_e9fb7ec")}
            </h2>
            <button
              type="button"
              className="referral-export-button"
              onClick={exportCsv}
            >
              {t("admin.generated.referrals.export_csv_5755f9a")}
            </button>
          </header>
          {financial.rows.length ? (
            <div className="creator-table-wrap">
              <table className="creator-table referral-transactions-table">
                <thead>
                  <tr>
                    <th scope="col">
                      {t("admin.generated.referrals.date_eb9a4bc")}
                    </th>
                    <th scope="col">
                      {t("admin.generated.referrals.referrer_548b0b9")}
                    </th>
                    <th scope="col">
                      {t("admin.generated.referrals.referred_creator_e2793bc")}
                    </th>
                    <th scope="col">
                      {t(
                        "admin.generated.referrals.creator_sale_source_e3045a5",
                      )}
                    </th>
                    <th scope="col">
                      {t("admin.generated.referrals.base_earning_211041f")}
                    </th>
                    <th scope="col">
                      {t("admin.generated.referrals.rate_3a9c736")}
                    </th>
                    <th scope="col">
                      {t("admin.generated.referrals.amount_43dc853")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {financial.rows.map((earning) => (
                    <tr key={earning.id}>
                      <td data-label={t("admin.generated.referrals.date_eb9a4bc")}>
                        {formatDateTime(
                          earning.createdAt,
                          languageTag,
                          t("admin.common.notRecorded"),
                        )}
                      </td>
                      <td data-column="Referrer" data-label={t("admin.generated.referrals.referrer_548b0b9")}>
                        {earning.referrerCreator ? (
                          <Link
                            to={`/app/creators?creator=${earning.referrerCreator.id}`}
                          >
                            {earning.referrerCreator.displayName}
                          </Link>
                        ) : (
                          t("admin.common.unknownCreator")
                        )}
                      </td>
                      <td data-label={t("admin.generated.referrals.referred_creator_e2793bc")}>
                        {earning.referredCreator ? (
                          <Link
                            to={`/app/creators?creator=${earning.referredCreator.id}`}
                          >
                            {earning.referredCreator.displayName ||
                              t("admin.common.unnamedCreator")}
                          </Link>
                        ) : (
                          t("admin.common.unknownCreator")
                        )}
                      </td>
                      <td data-label={t("admin.generated.referrals.creator_sale_source_e3045a5")}>
                        {earning.creatorSale?.id || earning.shopifyOrderId}
                      </td>
                      <td data-label={t("admin.generated.referrals.base_earning_211041f")}>
                        {earning.baseCreatorEarning}
                      </td>
                      <td data-label={t("admin.generated.referrals.rate_3a9c736")}>{earning.ratePercent}</td>
                      <td data-label={t("admin.generated.referrals.amount_43dc853")}>
                        <strong>{earning.finalEntitlement}</strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="dashboard-empty">
              {t(
                "admin.generated.referrals.no_referral_earnings_have_been_recorded_d70bd46",
              )}
            </div>
          )}
        </section>

        <section className="referral-summary-grid">
          <article className="referral-dashboard-panel">
            <header>
              <span
                className="referral-panel-icon referral-panel-icon--people"
                aria-hidden="true"
              />
              <h2>{t("admin.generated.referrals.by_referrer_5fdf42b")}</h2>
            </header>
            {financial.summary.byReferrer.length ? (
              <div className="creator-table-wrap creator-referral-table-wrap">
                <table className="creator-table creator-referral-table">
                  <thead>
                    <tr>
                      <th scope="col">
                        {t("admin.generated.referrals.creator_817b79b")}
                      </th>
                      <th scope="col">
                        {t("admin.generated.referrals.status_bae7d5b")}
                      </th>
                      <th scope="col">
                        {t("admin.generated.referrals.original_c0a8060")}
                      </th>
                      <th scope="col">
                        {t("admin.generated.referrals.adjustments_ce5b2f7")}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {financial.summary.byReferrer.map((creator) => (
                      <tr key={creator.creatorId}>
                        <td data-column="Creator" data-label={t("admin.generated.referrals.creator_817b79b")}>
                          <Link
                            to={`/app/creators?creator=${creator.creatorId}`}
                          >
                            {creator.displayName}
                          </Link>
                        </td>
                        <td data-column="Status" data-label={t("admin.generated.referrals.status_bae7d5b")}>
                          <StatusBadge status={creator.status} />
                        </td>
                        <td data-label={t("admin.generated.referrals.original_c0a8060")}>
                          {totalsLabel(creator.totals, "original")}
                        </td>
                        <td data-label={t("admin.generated.referrals.adjustments_ce5b2f7")}>
                          {totalsLabel(creator.totals, "adjustments")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="creator-referral-empty">
                {t(
                  "admin.generated.referrals.no_referrer_earnings_yet_ce2c9e5",
                )}
              </p>
            )}
          </article>
          <article className="referral-dashboard-panel">
            <header>
              <span
                className="referral-panel-icon referral-panel-icon--user"
                aria-hidden="true"
              />
              <h2>
                {t("admin.generated.referrals.by_referred_creator_3c85686")}
              </h2>
            </header>
            {financial.summary.byReferredCreator.length ? (
              <div className="creator-table-wrap creator-referral-table-wrap">
                <table className="creator-table creator-referral-table">
                  <thead>
                    <tr>
                      <th scope="col">
                        {t("admin.generated.referrals.creator_817b79b")}
                      </th>
                      <th scope="col">
                        {t("admin.generated.referrals.status_bae7d5b")}
                      </th>
                      <th scope="col">
                        {t("admin.generated.referrals.original_c0a8060")}
                      </th>
                      <th scope="col">
                        {t("admin.generated.referrals.adjustments_ce5b2f7")}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {financial.summary.byReferredCreator.map((creator) => (
                      <tr key={creator.creatorId}>
                        <td data-column="Creator" data-label={t("admin.generated.referrals.creator_817b79b")}>
                          <Link
                            to={`/app/creators?creator=${creator.creatorId}`}
                          >
                            {creator.displayName}
                          </Link>
                        </td>
                        <td data-column="Status" data-label={t("admin.generated.referrals.status_bae7d5b")}>
                          <StatusBadge status={creator.status} />
                        </td>
                        <td data-label={t("admin.generated.referrals.original_c0a8060")}>
                          {totalsLabel(creator.totals, "original")}
                        </td>
                        <td data-label={t("admin.generated.referrals.adjustments_ce5b2f7")}>
                          {totalsLabel(creator.totals, "adjustments")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="creator-referral-empty">
                {t(
                  "admin.generated.referrals.no_referred_creator_earnings_yet_43d27ea",
                )}
              </p>
            )}
          </article>
        </section>
      </div>
    </s-page>
  );
}

export function ErrorBoundary() {
  const { t } = useLocalization();
  return (
    <SafeAdminError
      heading={t(
        "admin.generated.referrals.referral_overview_unavailable_b50394f",
      )}
    />
  );
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
