import type { LoaderFunctionArgs } from "react-router";
import { Form, Link, Outlet, useLoaderData, useParams } from "react-router";
import { AdminStyles, SafeAdminError } from "../components/admin-ui";
import { authenticate } from "../shopify.server";
import {
  creatorOrderVariantLabel,
  formatDecimalMoney,
  listCreatorOrderItems,
} from "../services/creator-orders.server";
import { creatorEarning } from "../services/creator-sales";
import { useLocalization } from "../localization";

const STATUS_FILTERS = [
  "ALL",
  "NEW",
  "READY_FOR_PRODUCTION",
  "IN_PRODUCTION",
  "FULFILLED",
  "CANCELLED",
] as const;

function statusLabel(status: string) {
  return status
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatDate(value: string | Date, languageTag: string) {
  return new Intl.DateTimeFormat(languageTag, {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export async function loader({ request }: LoaderFunctionArgs) {
  const { session } = await authenticate.admin(request);
  const url = new URL(request.url);
  const status = url.searchParams.get("status") || "ALL";
  const query = url.searchParams.get("q") || "";
  const page = Number(url.searchParams.get("page") || 1);
  const result = await listCreatorOrderItems({
    shop: session.shop,
    status: status === "ALL" ? null : status,
    query,
    page,
    pageSize: 25,
  });
  const summary = new Map(
    result.summary.map((item) => [item.productionStatus, item._count._all]),
  );
  return {
    selected: STATUS_FILTERS.includes(status as (typeof STATUS_FILTERS)[number])
      ? status
      : "ALL",
    query,
    page: result.page,
    pageCount: result.pageCount,
    total: result.total,
    summary: Object.fromEntries(summary),
    commissionDue: [...result.commissionDue.entries()].map(
      ([currency, value]) => ({
        currency,
        amount: formatDecimalMoney(value, currency),
      }),
    ),
    items: result.items.map((item) => {
      const sale = item.creatorSale;
      const commission = sale
        ? creatorEarning(
            sale.grossSalesAmount.minus(sale.refundedSalesAmount),
            sale.commissionRateBps,
          )
        : null;
      return {
        id: item.id,
        orderName:
          item.shopifyOrderName || item.shopifyOrderId.split("/").pop(),
        createdAt: item.createdAt,
        customer: item.customerDisplayNameSnapshot || "Managed in Shopify",
        creator: item.creatorNameSnapshot,
        design: item.creatorProductTitleSnapshot,
        variant: creatorOrderVariantLabel(item),
        thumbnail:
          item.creatorPreviewUrl || item.creatorProduct.previewUrl || null,
        quantity: item.quantity,
        value: formatDecimalMoney(item.lineSubtotal, item.currencyCode),
        commission: commission
          ? formatDecimalMoney(commission, item.currencyCode)
          : "Missing sale",
        productionStatus: item.productionStatus,
      };
    }),
  };
}

export default function CreatorOrdersIndex() {
  const { languageTag, t, text } = useLocalization();
  const data = useLoaderData<typeof loader>();
  const routeParams = useParams();
  const params = new URLSearchParams();
  if (data.query) params.set("q", data.query);

  if (routeParams.id) {
    return (
      <>
        <AdminStyles />
        <Outlet />
      </>
    );
  }

  return (
    <s-page
      heading={t("admin.generated.creator_orders.creator_orders_295bc20")}
    >
      <AdminStyles />
      <div className="creator-admin-page creator-orders-page">
        <header className="creator-orders-header">
          <div>
            <nav
              className="creator-orders-breadcrumb"
              aria-label={t(
                "admin.generated.creator_orders.breadcrumb_c766e66",
              )}
            >
              <Link to="/app">
                {t("admin.generated.creator_orders.dashboard_d87f47b")}
              </Link>
              <span aria-hidden="true">›</span>
              <strong>
                {t("admin.generated.creator_orders.creator_orders_295bc20")}
              </strong>
            </nav>
            <h1>
              {t("admin.generated.creator_orders.creator_orders_295bc20")}
            </h1>
            <p>
              {t(
                "admin.generated.creator_orders.one_shopify_order_can_contain_multiple_creator_lines_e_b0f663e",
              )}
            </p>
          </div>
          <Form method="get" className="creator-orders-search">
            <span aria-hidden="true" />
            <input
              name="q"
              defaultValue={data.query}
              placeholder={t(
                "admin.generated.creator_orders.search_order_creator_design_customer_aef0713",
              )}
            />
            <input type="hidden" name="status" value={data.selected} />
            <button type="submit">
              {t("admin.generated.creator_orders.search_bce0641")}
            </button>
          </Form>
        </header>

        <section
          className="creator-order-metrics creator-orders-metrics"
          aria-label={t(
            "admin.generated.creator_orders.creator_order_summary_dddf582",
          )}
        >
          {["NEW", "READY_FOR_PRODUCTION", "IN_PRODUCTION", "FULFILLED"].map(
            (status) => (
              <article className="creator-order-metric" key={status}>
                <span
                  className={`creator-status-dot creator-status-dot--${status.toLowerCase()}`}
                />
                <p>{statusLabel(status)}</p>
                <strong>{data.summary[status] || 0}</strong>
              </article>
            ),
          )}
          <article className="creator-order-metric">
            <span className="creator-status-dot creator-status-dot--commission" />
            <p>{t("admin.generated.creator_orders.commission_due_315209a")}</p>
            <strong>
              {data.commissionDue.length
                ? data.commissionDue.map((item) => item.amount).join(" / ")
                : "-"}
            </strong>
          </article>
        </section>

        <div className="creator-status-tabs creator-orders-tabs">
          {STATUS_FILTERS.map((status) => (
            <Link
              key={status}
              to={`/app/creator-orders?status=${status}${
                data.query ? `&q=${encodeURIComponent(data.query)}` : ""
              }`}
              className={
                status === data.selected
                  ? "creator-status-tab creator-status-tab--active"
                  : "creator-status-tab"
              }
            >
              {text(statusLabel(status))}
            </Link>
          ))}
        </div>

        <section className="creator-admin-panel creator-orders-panel">
          {data.items.length ? (
            <div className="creator-table-wrap">
              <table className="creator-table creator-orders-table">
                <thead>
                  <tr>
                    <th>{t("admin.generated.creator_orders.order_1d75774")}</th>
                    <th>
                      {t("admin.generated.creator_orders.customer_0e85749")}
                    </th>
                    <th>
                      {t("admin.generated.creator_orders.design_59b0353")}
                    </th>
                    <th>
                      {t("admin.generated.creator_orders.creator_817b79b")}
                    </th>
                    <th>
                      {t("admin.generated.creator_orders.variant_cc91b1e")}
                    </th>
                    <th>{t("admin.generated.creator_orders.qty_1e5ff9e")}</th>
                    <th>{t("admin.generated.creator_orders.value_8dce170")}</th>
                    <th>
                      {t("admin.generated.creator_orders.status_bae7d5b")}
                    </th>
                    <th>
                      {t("admin.generated.creator_orders.actions_c3cd636")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.items.map((item) => (
                    <tr key={item.id}>
                      <td data-label={t("admin.generated.creator_orders.order_1d75774")}>
                        <strong className="creator-order-name">
                          {item.orderName}
                        </strong>
                        <span className="creator-table-subtext">
                          {formatDate(item.createdAt, languageTag)}
                        </span>
                      </td>
                      <td data-label={t("admin.generated.creator_orders.customer_0e85749")}>{text(item.customer)}</td>
                      <td data-label={t("admin.generated.creator_orders.design_59b0353")}>
                        <div className="creator-order-design-cell">
                          {item.thumbnail ? (
                            <img src={item.thumbnail} alt="" />
                          ) : (
                            <span />
                          )}
                          <strong>{item.design}</strong>
                        </div>
                      </td>
                      <td data-column="Creator" data-label={t("admin.generated.creator_orders.creator_817b79b")}>{item.creator}</td>
                      <td data-label={t("admin.generated.creator_orders.variant_cc91b1e")}>{item.variant}</td>
                      <td data-label={t("admin.generated.creator_orders.qty_1e5ff9e")}>{item.quantity}</td>
                      <td data-label={t("admin.generated.creator_orders.value_8dce170")}>{item.value}</td>
                      <td data-column="Status" data-label={t("admin.generated.creator_orders.status_bae7d5b")}>
                        <span
                          className={`creator-order-badge creator-order-badge--${item.productionStatus.toLowerCase()}`}
                        >
                          {text(statusLabel(item.productionStatus))}
                        </span>
                      </td>
                      <td data-column="Actions" data-label={t("admin.generated.creator_orders.actions_c3cd636")}>
                        <Link
                          to={`/app/creator-orders/${item.id}`}
                          className="creator-order-menu-link"
                          aria-label={t("admin.orders.viewOrder", {
                            order: item.orderName || "",
                          })}
                          title={t(
                            "admin.generated.creator_orders.view_order_0df2797",
                          )}
                        >
                          <span>
                            {t("admin.generated.creator_orders.view_69bd4ef")}
                          </span>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="dashboard-empty">
              <strong>
                {t(
                  "admin.generated.creator_orders.no_creator_orders_yet_304747f",
                )}
              </strong>
              <span className="dashboard-muted">
                {t(
                  "admin.generated.creator_orders.creator_attributed_order_lines_will_appear_here_after__c8fb5e4",
                )}
              </span>
            </div>
          )}

          <div className="creator-link-row creator-orders-pagination">
            <span>
              {t("admin.generated.creator_orders.showing_163d817")}
              {data.items.length ? (data.page - 1) * 25 + 1 : 0}
              {t("admin.generated.creator_orders.to_4374aae")}{" "}
              {Math.min(data.page * 25, data.total)}
              {t("admin.generated.creator_orders.of_de04fa0")}
              {data.total}
              {t("admin.generated.creator_orders.lines_8525aaa")}
            </span>
            <div>
              {data.page > 1 ? (
                <Link
                  className="creator-table-link creator-page-arrow"
                  to={`/app/creator-orders?status=${data.selected}&page=${
                    data.page - 1
                  }${data.query ? `&q=${encodeURIComponent(data.query)}` : ""}`}
                  aria-label={t(
                    "admin.generated.creator_orders.previous_page_81f5471",
                  )}
                >
                  ‹
                </Link>
              ) : (
                <span className="creator-page-arrow creator-page-arrow--disabled">
                  ‹
                </span>
              )}
              <strong>{data.page}</strong>
              {data.page < data.pageCount ? (
                <Link
                  className="creator-table-link creator-page-arrow"
                  to={`/app/creator-orders?status=${data.selected}&page=${
                    data.page + 1
                  }${data.query ? `&q=${encodeURIComponent(data.query)}` : ""}`}
                  aria-label={t(
                    "admin.generated.creator_orders.next_page_4bfc194",
                  )}
                >
                  ›
                </Link>
              ) : (
                <span className="creator-page-arrow creator-page-arrow--disabled">
                  ›
                </span>
              )}
            </div>
            <span>
              {t("admin.generated.creator_orders.page_fb06270")}
              {data.page}
              {t("admin.generated.creator_orders.of_de04fa0")}
              {data.pageCount}
            </span>
          </div>
        </section>
      </div>
    </s-page>
  );
}

export function ErrorBoundary() {
  const { t } = useLocalization();
  return (
    <SafeAdminError
      heading={t("admin.generated.creator_orders.creator_orders_295bc20")}
    />
  );
}
