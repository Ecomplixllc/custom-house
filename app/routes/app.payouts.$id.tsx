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
  approvePayout,
  markPayoutPaid,
  rejectPayout,
} from "../services/payouts.server";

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

function detailEntries(
  details: Record<string, string | null> | null | undefined,
) {
  return Object.entries(details || {}).filter(([, value]) => value);
}

export async function loader({ request, params }: LoaderFunctionArgs) {
  const { session } = await authenticate.admin(request);
  const payoutId = params.id || "";
  if (!payoutId) return redirect("/app/payouts");
  const payout = await adminPayoutDetail(session.shop, payoutId);
  return { payout };
}

export async function action({ request, params }: ActionFunctionArgs) {
  const { session } = await authenticate.admin(request);
  const form = await request.formData();
  const intent = String(form.get("intent") || "");
  const payoutId = params.id || "";
  if (!payoutId) return redirect("/app/payouts");
  if (intent === "approve") {
    await approvePayout({
      shop: session.shop,
      payoutId,
      adminNote: String(form.get("adminNote") || ""),
    });
  }
  if (intent === "reject") {
    await rejectPayout({
      shop: session.shop,
      payoutId,
      rejectionReason: String(form.get("rejectionReason") || ""),
      adminNote: String(form.get("adminNote") || ""),
    });
  }
  if (intent === "mark-paid") {
    await markPayoutPaid({
      shop: session.shop,
      payoutId,
      transactionReference: String(form.get("transactionReference") || ""),
      adminNote: String(form.get("adminNote") || ""),
    });
  }
  return redirect(`/app/payouts/${encodeURIComponent(payoutId)}`);
}

export default function AdminPayoutDetail() {
  const { languageTag, t, text } = useLocalization();
  const { payout } = useLoaderData<typeof loader>();

  return (
    <s-page
      heading={t("admin.generated.payouts_id.payout_history_detail_90e8e1f")}
    >
      <AdminStyles />
      <div className="creator-admin-page payout-admin-page payout-detail-page">
        <header className="payout-admin-header">
          <span className="payout-home-icon" aria-hidden="true" />
          <span className="payout-header-divider" aria-hidden="true">
            /
          </span>
          <h1>
            {t("admin.generated.payouts_id.payout_history_detail_90e8e1f")}
          </h1>
          <Link className="payout-modal-close" to="/app/payouts">
            {t("admin.generated.payouts_id.back_b52b36b")}
          </Link>
        </header>

        <section className="creator-admin-card payout-admin-panel payout-detail-header">
          <header className="payout-panel-header">
            <div>
              <h2>{payout.creator.displayName}</h2>
              <p>
                {payout.amount} · {payout.currency}
              </p>
            </div>
            <div className="creator-inline-actions payout-action-group">
              <StatusBadge status={payout.status} />
              {payout.status === "REQUESTED" ? (
                <>
                  <Form method="post">
                    <input type="hidden" name="intent" value="approve" />
                    <SubmitButton>
                      {t("admin.generated.payouts_id.approve_7b2c7f1")}
                    </SubmitButton>
                  </Form>
                  <Form method="post">
                    <input type="hidden" name="intent" value="reject" />
                    <input
                      name="rejectionReason"
                      placeholder={t(
                        "admin.generated.payouts_id.reason_f219cc0",
                      )}
                      required
                    />
                    <SubmitButton>
                      {t("admin.generated.payouts_id.reject_2b03b59")}
                    </SubmitButton>
                  </Form>
                </>
              ) : payout.status === "APPROVED" ? (
                <Form
                  method="post"
                  className="creator-inline-actions payout-action-group"
                >
                  <input type="hidden" name="intent" value="mark-paid" />
                  <input
                    name="transactionReference"
                    placeholder={t(
                      "admin.generated.payouts_id.payment_reference_197b45d",
                    )}
                    required
                  />
                  <SubmitButton>
                    {t("admin.generated.payouts_id.mark_paid_522bb48")}
                  </SubmitButton>
                </Form>
              ) : null}
            </div>
          </header>
        </section>

        {payout.methodDetailsError ? (
          <s-banner tone="critical">{payout.methodDetailsError}</s-banner>
        ) : null}

        <div className="payout-detail-grid">
          <section className="creator-admin-card payout-admin-panel">
            <h2>{t("admin.generated.payouts_id.payout_history_877b60e")}</h2>
            <dl className="creator-admin-definition-grid">
              <dt>{t("admin.generated.payouts_id.requested_c26bf60")}</dt>
              <dd>{payout.requestedAmount}</dd>
              <dt>{t("admin.generated.payouts_id.fee_c6e89c9")}</dt>
              <dd>{payout.fee}</dd>
              <dt>{t("admin.generated.payouts_id.net_9bb81c2")}</dt>
              <dd>{payout.netAmount}</dd>
              <dt>
                {t("admin.generated.payouts_id.product_allocation_9bda6a3")}
              </dt>
              <dd>{payout.productAllocation}</dd>
              <dt>
                {t("admin.generated.payouts_id.referral_allocation_c1900d8")}
              </dt>
              <dd>{payout.referralAllocation}</dd>
              <dt>{t("admin.generated.payouts_id.requested_at_f00f0a0")}</dt>
              <dd>{formatDateTime(payout.requestedAt, languageTag, t("admin.common.notRecorded"))}</dd>
              <dt>{t("admin.generated.payouts_id.approved_at_954ea97")}</dt>
              <dd>{formatDateTime(payout.approvedAt, languageTag, t("admin.common.notRecorded"))}</dd>
              <dt>{t("admin.generated.payouts_id.paid_at_55c62e1")}</dt>
              <dd>{formatDateTime(payout.paidAt, languageTag, t("admin.common.notRecorded"))}</dd>
              <dt>{t("admin.generated.payouts_id.rejected_at_c5bab54")}</dt>
              <dd>{formatDateTime(payout.rejectedAt, languageTag, t("admin.common.notRecorded"))}</dd>
              <dt>{t("admin.generated.payouts_id.cancelled_at_5122e8d")}</dt>
              <dd>{formatDateTime(payout.cancelledAt, languageTag, t("admin.common.notRecorded"))}</dd>
              <dt>
                {t("admin.generated.payouts_id.transaction_reference_976a747")}
              </dt>
              <dd>{payout.transactionReference || t("admin.common.notRecorded")}</dd>
            </dl>
          </section>
          <section className="creator-admin-card payout-admin-panel">
            <h2>{t("admin.generated.payouts_id.payment_snapshot_d9e264f")}</h2>
            <dl className="creator-admin-definition-grid">
              <dt>{t("admin.generated.payouts_id.method_8830694")}</dt>
              <dd>{payout.method}</dd>
              {detailEntries(payout.methodDetails).map(([key, value]) => (
                <div key={key}>
                  <dt>{text(titleCase(key))}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
              <dt>{t("admin.generated.payouts_id.creator_note_78d9c67")}</dt>
              <dd>{payout.creatorNote || t("admin.common.notRecorded")}</dd>
              <dt>{t("admin.generated.payouts_id.admin_note_4b73857")}</dt>
              <dd>{payout.adminNote || t("admin.common.notRecorded")}</dd>
              <dt>
                {t("admin.generated.payouts_id.rejection_reason_24561f1")}
              </dt>
              <dd>{payout.rejectionReason || t("admin.common.notRecorded")}</dd>
            </dl>
          </section>
        </div>
      </div>
    </s-page>
  );
}

export function ErrorBoundary() {
  const { t } = useLocalization();
  return (
    <SafeAdminError
      heading={t(
        "admin.generated.payouts_id.payout_history_detail_unavailable_b52be1a",
      )}
    />
  );
}

export const headers: HeadersFunction = (headersArgs) =>
  boundary.headers(headersArgs);
