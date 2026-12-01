import type {
  ActionFunctionArgs,
  HeadersFunction,
  LoaderFunctionArgs,
} from "react-router";
import { Form, Link, redirect, useLoaderData } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import {
  AdminStyles,
  SafeAdminError,
  StatusBadge,
  SubmitButton,
} from "../components/admin-ui";
import { authenticate } from "../shopify.server";
import { useLocalization } from "../localization";
import {
  adminPayoutDetail,
  adminPayoutsSummary,
  approvePayout,
  markPayoutPaid,
  rejectPayout,
} from "../services/payouts.server";

const PAYOUT_STATUSES = [
  "REQUESTED",
  "APPROVED",
  "PROCESSING",
  "PAID",
  "REJECTED",
  "CANCELLED",
  "FAILED",
] as const;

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
    timeZone: "UTC",
  }).format(new Date(value));
}

function titleCase(value: string) {
  return value
    .split("_")
    .map((part) => part[0] + part.slice(1).toLowerCase())
    .join(" ");
}

function statusClass(value: string) {
  return value.toLowerCase().replace(/_/g, "-");
}

function detailEntries(
  details: Record<string, string | null> | null | undefined,
) {
  return Object.entries(details || {}).filter(([, value]) => value);
}

export async function loader({ request }: LoaderFunctionArgs) {
  const { session } = await authenticate.admin(request);
  const url = new URL(request.url);
  const status = url.searchParams.get("status");
  const currency = url.searchParams.get("currency");
  const payoutId = url.searchParams.get("payoutId");
  const page = Number(url.searchParams.get("page") || "1");
  const [summary, selectedPayout] = await Promise.all([
    adminPayoutsSummary(session.shop, { status, currency, page, pageSize: 25 }),
    payoutId
      ? adminPayoutDetail(session.shop, payoutId).catch(() => null)
      : Promise.resolve(null),
  ]);
  return {
    filters: {
      status: status || "ALL",
      currency: currency || "",
      payoutId: payoutId || "",
    },
    selectedPayout,
    summary,
  };
}

export async function action({ request }: ActionFunctionArgs) {
  const { session } = await authenticate.admin(request);
  const form = await request.formData();
  const intent = String(form.get("intent") || "");
  if (intent === "approve") {
    await approvePayout({
      shop: session.shop,
      payoutId: String(form.get("payoutId") || ""),
      adminNote: String(form.get("adminNote") || ""),
    });
  }
  if (intent === "reject") {
    await rejectPayout({
      shop: session.shop,
      payoutId: String(form.get("payoutId") || ""),
      rejectionReason: String(form.get("rejectionReason") || ""),
      adminNote: String(form.get("adminNote") || ""),
    });
  }
  if (intent === "mark-paid") {
    await markPayoutPaid({
      shop: session.shop,
      payoutId: String(form.get("payoutId") || ""),
      transactionReference: String(form.get("transactionReference") || ""),
      adminNote: String(form.get("adminNote") || ""),
    });
  }
  return redirect("/app/payouts");
}

export default function AdminPayouts() {
  const { languageTag, t, text } = useLocalization();
  const { filters, selectedPayout, summary } = useLoaderData<typeof loader>();
  const statusCounts = summary.statusCounts || {};

  return (
    <s-page heading={t("admin.generated.payouts.creator_payouts_f08b33c")}>
      <AdminStyles />
      <div className="creator-admin-page payout-admin-page">
        <header className="payout-admin-header">
          <span className="payout-home-icon" aria-hidden="true" />
          <span className="payout-header-divider" aria-hidden="true">
            /
          </span>
          <h1>{t("admin.generated.payouts.creator_payouts_f08b33c")}</h1>
          <button
            type="button"
            className="payout-header-menu"
            aria-label={t(
              "admin.generated.payouts.more_payout_options_2c8386f",
            )}
          />
        </header>

        <section className="creator-admin-stats payout-status-grid">
          {PAYOUT_STATUSES.map((status) => (
            <article
              key={status}
              className={`payout-stat-card payout-stat-card--${statusClass(status)}`}
            >
              <span className="payout-stat-icon" aria-hidden="true" />
              <div>
                <p>{text(titleCase(status))}</p>
                <strong>{statusCounts[status] || 0}</strong>
                <small>{t("admin.generated.payouts.records_86761b6")}</small>
              </div>
            </article>
          ))}
        </section>

        <section className="creator-admin-card payout-admin-panel payout-history-panel">
          <header className="payout-panel-header">
            <div>
              <h2>{t("admin.generated.payouts.payout_history_877b60e")}</h2>
              <p>
                {t(
                  "admin.generated.payouts.review_creator_payout_requests_status_changes_and_manu_ac08b6c",
                )}
              </p>
            </div>
          </header>
          <Form method="get" className="creator-filter-bar payout-filter-form">
            <label>
              {t("admin.generated.payouts.status_bae7d5b")}
              <select name="status" defaultValue={filters.status}>
                <option value="ALL">
                  {t("admin.generated.payouts.all_6a72085")}
                </option>
                {PAYOUT_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {text(titleCase(status))}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {t("admin.generated.payouts.currency_e070de2")}
              <input
                name="currency"
                defaultValue={filters.currency}
                placeholder="SEK"
              />
            </label>
            <button type="submit" className="payout-filter-button">
              {t("admin.generated.payouts.filter_payouts_fe083b2")}
            </button>
          </Form>
          <p className="creator-admin-table-note">
            {t(
              "admin.generated.payouts.default_view_is_all_statuses_including_rejected_and_ca_56ba166",
            )}
          </p>
          <div className="creator-table-wrap">
            <table className="creator-table payout-table payout-history-table">
              <thead>
                <tr>
                  <th>{t("admin.generated.payouts.creator_817b79b")}</th>
                  <th>{t("admin.generated.payouts.method_8830694")}</th>
                  <th>{t("admin.generated.payouts.amount_43dc853")}</th>
                  <th>{t("admin.generated.payouts.product_dd3b86d")}</th>
                  <th>{t("admin.generated.payouts.referral_1c6984f")}</th>
                  <th>{t("admin.generated.payouts.status_bae7d5b")}</th>
                  <th>{t("admin.generated.payouts.requested_c26bf60")}</th>
                  <th>{t("admin.generated.payouts.actions_c3cd636")}</th>
                </tr>
              </thead>
              <tbody>
                {summary.rows.length ? (
                  summary.rows.map((payout) => (
                    <tr key={payout.id}>
                      <td data-column="Creator" data-label={t("admin.generated.payouts.creator_817b79b")}>
                        <Link to={`/app/payouts?payoutId=${payout.id}`}>
                          {payout.creator.displayName}
                        </Link>
                      </td>
                      <td data-label={t("admin.generated.payouts.method_8830694")}>{payout.method}</td>
                      <td data-label={t("admin.generated.payouts.amount_43dc853")}>{payout.amount}</td>
                      <td data-label={t("admin.generated.payouts.product_dd3b86d")}>{payout.productAllocation}</td>
                      <td data-label={t("admin.generated.payouts.referral_1c6984f")}>{payout.referralAllocation}</td>
                      <td data-column="Status" data-label={t("admin.generated.payouts.status_bae7d5b")}>
                        <StatusBadge status={payout.status} />
                      </td>
                      <td data-label={t("admin.generated.payouts.requested_c26bf60")}>
                        {formatDateTime(
                          payout.requestedAt,
                          languageTag,
                          t("admin.common.notRecorded"),
                        )}
                      </td>
                      <td data-column="Actions" data-label={t("admin.generated.payouts.actions_c3cd636")}>
                        <div className="creator-inline-actions payout-action-group">
                          <Link
                            className="payout-view-link"
                            to={`/app/payouts?payoutId=${payout.id}`}
                          >
                            {t("admin.generated.payouts.view_69bd4ef")}
                          </Link>
                          {payout.status === "REQUESTED" ? (
                            <>
                              <Form method="post">
                                <input
                                  type="hidden"
                                  name="intent"
                                  value="approve"
                                />
                                <input
                                  type="hidden"
                                  name="payoutId"
                                  value={payout.id}
                                />
                                <SubmitButton>
                                  {t("admin.generated.payouts.approve_7b2c7f1")}
                                </SubmitButton>
                              </Form>
                              <Form method="post">
                                <input
                                  type="hidden"
                                  name="intent"
                                  value="reject"
                                />
                                <input
                                  type="hidden"
                                  name="payoutId"
                                  value={payout.id}
                                />
                                <input
                                  name="rejectionReason"
                                  placeholder={t(
                                    "admin.generated.payouts.reason_f219cc0",
                                  )}
                                  required
                                />
                                <SubmitButton>
                                  {t("admin.generated.payouts.reject_2b03b59")}
                                </SubmitButton>
                              </Form>
                            </>
                          ) : payout.status === "APPROVED" ? (
                            <Form
                              method="post"
                              className="creator-inline-actions payout-action-group"
                            >
                              <input
                                type="hidden"
                                name="intent"
                                value="mark-paid"
                              />
                              <input
                                type="hidden"
                                name="payoutId"
                                value={payout.id}
                              />
                              <input
                                name="transactionReference"
                                placeholder={t(
                                  "admin.generated.payouts.payment_reference_197b45d",
                                )}
                                required
                              />
                              <SubmitButton>
                                {t("admin.generated.payouts.mark_paid_522bb48")}
                              </SubmitButton>
                            </Form>
                          ) : (
                            <span className="payout-muted-action">
                              {t("admin.generated.payouts.no_action_f34ac77")}
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8}>
                      {t(
                        "admin.generated.payouts.no_payout_requests_found_188ca9c",
                      )}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="creator-admin-table-note">
            {t("admin.generated.payouts.showing_163d817")}
            {summary.rows.length}
            {t("admin.generated.payouts.of_de04fa0")}
            {summary.total}
            {t("admin.generated.payouts.payout_records_ad00354")}
          </p>
        </section>

        {selectedPayout ? (
          <div className="payout-detail-modal-backdrop" role="presentation">
            <section
              aria-labelledby="payout-detail-title"
              aria-modal="true"
              className="creator-admin-card payout-admin-panel payout-detail-modal"
              role="dialog"
            >
              <header className="payout-panel-header payout-detail-modal-header">
                <div>
                  <h2 id="payout-detail-title">
                    {t("admin.generated.payouts.payout_history_detail_90e8e1f")}
                  </h2>
                  <p>
                    {selectedPayout.creator.displayName} ·{" "}
                    {selectedPayout.amount} · {selectedPayout.currency}
                  </p>
                </div>
                <div className="creator-inline-actions payout-action-group">
                  <StatusBadge status={selectedPayout.status} />
                  <Link
                    className="payout-modal-close"
                    to="/app/payouts"
                    aria-label={t(
                      "admin.generated.payouts.close_payout_details_0d5425e",
                    )}
                  >
                    {t("admin.generated.payouts.close_bbfa773")}
                  </Link>
                </div>
              </header>
              {selectedPayout.methodDetailsError ? (
                <s-banner tone="critical">
                  {selectedPayout.methodDetailsError}
                </s-banner>
              ) : null}
              <div className="payout-detail-grid">
                <section>
                  <h3>{t("admin.generated.payouts.payout_history_877b60e")}</h3>
                  <dl className="creator-admin-definition-grid">
                    <dt>{t("admin.generated.payouts.requested_c26bf60")}</dt>
                    <dd>{selectedPayout.requestedAmount}</dd>
                    <dt>{t("admin.generated.payouts.fee_c6e89c9")}</dt>
                    <dd>{selectedPayout.fee}</dd>
                    <dt>{t("admin.generated.payouts.net_9bb81c2")}</dt>
                    <dd>{selectedPayout.netAmount}</dd>
                    <dt>
                      {t("admin.generated.payouts.product_allocation_9bda6a3")}
                    </dt>
                    <dd>{selectedPayout.productAllocation}</dd>
                    <dt>
                      {t("admin.generated.payouts.referral_allocation_c1900d8")}
                    </dt>
                    <dd>{selectedPayout.referralAllocation}</dd>
                    <dt>{t("admin.generated.payouts.requested_at_f00f0a0")}</dt>
                    <dd>{formatDateTime(selectedPayout.requestedAt, languageTag, t("admin.common.notRecorded"))}</dd>
                    <dt>{t("admin.generated.payouts.approved_at_954ea97")}</dt>
                    <dd>{formatDateTime(selectedPayout.approvedAt, languageTag, t("admin.common.notRecorded"))}</dd>
                    <dt>{t("admin.generated.payouts.paid_at_55c62e1")}</dt>
                    <dd>{formatDateTime(selectedPayout.paidAt, languageTag, t("admin.common.notRecorded"))}</dd>
                    <dt>{t("admin.generated.payouts.rejected_at_c5bab54")}</dt>
                    <dd>{formatDateTime(selectedPayout.rejectedAt, languageTag, t("admin.common.notRecorded"))}</dd>
                    <dt>{t("admin.generated.payouts.cancelled_at_5122e8d")}</dt>
                    <dd>{formatDateTime(selectedPayout.cancelledAt, languageTag, t("admin.common.notRecorded"))}</dd>
                    <dt>
                      {t(
                        "admin.generated.payouts.transaction_reference_976a747",
                      )}
                    </dt>
                    <dd>
                      {selectedPayout.transactionReference || t("admin.common.notRecorded")}
                    </dd>
                  </dl>
                </section>
                <section>
                  <h3>
                    {t("admin.generated.payouts.payment_snapshot_d9e264f")}
                  </h3>
                  <dl className="creator-admin-definition-grid">
                    <dt>{t("admin.generated.payouts.method_8830694")}</dt>
                    <dd>{selectedPayout.method}</dd>
                    {detailEntries(selectedPayout.methodDetails).map(
                      ([key, value]) => (
                        <div key={key}>
                          <dt>{text(titleCase(key))}</dt>
                          <dd>{value}</dd>
                        </div>
                      ),
                    )}
                    <dt>{t("admin.generated.payouts.creator_note_78d9c67")}</dt>
                    <dd>{selectedPayout.creatorNote || t("admin.common.notRecorded")}</dd>
                    <dt>{t("admin.generated.payouts.admin_note_4b73857")}</dt>
                    <dd>{selectedPayout.adminNote || t("admin.common.notRecorded")}</dd>
                    <dt>
                      {t("admin.generated.payouts.rejection_reason_24561f1")}
                    </dt>
                    <dd>{selectedPayout.rejectionReason || t("admin.common.notRecorded")}</dd>
                  </dl>
                </section>
              </div>
            </section>
          </div>
        ) : filters.payoutId ? (
          <div className="payout-detail-modal-backdrop" role="presentation">
            <section
              aria-labelledby="payout-detail-missing-title"
              aria-modal="true"
              className="creator-admin-card payout-admin-panel payout-detail-modal payout-detail-modal--small"
              role="dialog"
            >
              <header className="payout-panel-header payout-detail-modal-header">
                <div>
                  <h2 id="payout-detail-missing-title">
                    {t("admin.generated.payouts.payout_history_detail_90e8e1f")}
                  </h2>
                  <p>
                    {t(
                      "admin.generated.payouts.this_payout_record_could_not_be_found_it_may_have_been_9210588",
                    )}
                  </p>
                </div>
                <Link
                  className="payout-modal-close"
                  to="/app/payouts"
                  aria-label={t(
                    "admin.generated.payouts.close_payout_details_0d5425e",
                  )}
                >
                  {t("admin.generated.payouts.close_bbfa773")}
                </Link>
              </header>
            </section>
          </div>
        ) : null}
      </div>
    </s-page>
  );
}

export function ErrorBoundary() {
  return (
    <>
      <AdminStyles />
      <SafeAdminError />
    </>
  );
}

export const headers: HeadersFunction = (headersArgs) =>
  boundary.headers(headersArgs);
