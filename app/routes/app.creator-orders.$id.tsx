import { useState } from "react";
import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";
import { Form, Link, useActionData, useLoaderData } from "react-router";
import { AdminGraphqlClient } from "../services/shopify-graphql.server";
import {
  AdminStyles,
  SafeAdminError,
  SubmitButton,
} from "../components/admin-ui";
import { authenticate } from "../shopify.server";
import {
  creatorOrderVariantLabel,
  formatDecimalMoney,
  getCreatorOrderItem,
  shopifyAdminOrderUrl,
  shopifyOrderAdminDetails,
  updateCreatorOrderProduction,
} from "../services/creator-orders.server";
import { creatorEarning } from "../services/creator-sales";
import { creatorProductionMetadataFromAttributes } from "../services/creator-production-metadata";
import { useLocalization } from "../localization";

function statusLabel(status: string) {
  return status
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function shortId(value: string | null | undefined) {
  if (!value) return "-";
  return value.length > 18
    ? `${value.slice(0, 10)}...${value.slice(-6)}`
    : value;
}

function dateLabel(
  value: string | Date | null | undefined,
  languageTag: string,
) {
  if (!value) return "-";
  return new Intl.DateTimeFormat(languageTag, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

type ProductionFileFormat = "pdf" | "png";
type DownloadState = ProductionFileFormat | null;

type ShopifyAdminGlobal = {
  idToken?: () => Promise<string>;
  toast?: {
    show?: (message: string, options?: { isError?: boolean }) => void;
  };
};

declare const shopify: ShopifyAdminGlobal | undefined;

function parseFilenameFromContentDisposition(value: string | null) {
  if (!value) return null;
  const encoded = value.match(/filename\*=UTF-8''([^;]+)/i)?.[1];
  if (encoded) {
    try {
      return decodeURIComponent(encoded.replace(/^"|"$/g, ""));
    } catch {
      return encoded.replace(/^"|"$/g, "");
    }
  }
  return (
    value.match(/filename="([^"]+)"/i)?.[1] ||
    value.match(/filename=([^;]+)/i)?.[1]?.trim() ||
    null
  );
}

function fallbackProductionFilename(
  format: ProductionFileFormat,
  contentType: string,
) {
  if (format === "pdf") return "creator-design.pdf";
  return contentType.includes("application/zip")
    ? "creator-design-png.zip"
    : "creator-design.png";
}

function productionFileAcceptHeader(format: ProductionFileFormat) {
  return format === "pdf"
    ? "application/pdf"
    : "image/png, application/zip, application/octet-stream";
}

function productionFileSuccessMessage(
  format: ProductionFileFormat,
  contentType: string,
) {
  if (format === "pdf") return "PDF downloaded";
  return contentType.includes("application/zip")
    ? "PNG package downloaded"
    : "PNG downloaded";
}

function productionFileErrorMessage(code: string) {
  if (
    code === "AUTH_OR_HTML_RESPONSE" ||
    code === "PRODUCTION_FILE_AUTH_HTML_RESPONSE"
  ) {
    return "Your Shopify Admin session needs to be refreshed.";
  }
  if (code === "PITCHPRINT_PROJECT_MISSING") {
    return "No production project is available for this historical order.";
  }
  if (code === "PITCHPRINT_RENDER_FAILED") {
    return "PitchPrint could not generate this file. Please try again.";
  }
  return "Unable to download the file. Please try again.";
}

async function currentShopifyIdToken() {
  if (typeof shopify === "undefined" || !shopify.idToken) {
    throw new Error("AUTH_OR_HTML_RESPONSE");
  }
  return shopify.idToken();
}

function showAdminToast(message: string, isError = false) {
  if (typeof shopify !== "undefined" && shopify.toast?.show) {
    shopify.toast.show(message, isError ? { isError: true } : undefined);
  }
}

async function errorCodeFromResponse(response: Response, contentType: string) {
  if (contentType.includes("application/json")) {
    const payload = await response.json().catch(() => null);
    return payload?.error?.code || "NETWORK_ERROR";
  }
  if (contentType.includes("text/html")) {
    return "PRODUCTION_FILE_AUTH_HTML_RESPONSE";
  }
  return "NETWORK_ERROR";
}

async function downloadCreatorProductionFile({
  creatorOrderItemId,
  format,
}: {
  creatorOrderItemId: string;
  format: ProductionFileFormat;
}) {
  const token = await currentShopifyIdToken();
  const url =
    `/app/creator-orders/${encodeURIComponent(creatorOrderItemId)}` +
    `/production-file?format=${encodeURIComponent(format)}`;
  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: productionFileAcceptHeader(format),
    },
    credentials: "same-origin",
  });
  const contentType = response.headers.get("content-type") || "";

  if (!response.ok) {
    throw new Error(await errorCodeFromResponse(response, contentType));
  }
  if (contentType.includes("text/html")) {
    throw new Error("PRODUCTION_FILE_AUTH_HTML_RESPONSE");
  }

  const blob = await response.blob();
  const filename =
    parseFilenameFromContentDisposition(
      response.headers.get("content-disposition"),
    ) || fallbackProductionFilename(format, contentType);
  const blobUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = blobUrl;
  anchor.download = filename;
  anchor.style.display = "none";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => {
    URL.revokeObjectURL(blobUrl);
  }, 1000);
  return { contentType, filename };
}

function legalStatusActions(status: string) {
  if (status === "NEW") {
    return [
      { value: "READY_FOR_PRODUCTION", label: "Mark Ready for Production" },
    ];
  }
  if (status === "READY_FOR_PRODUCTION") {
    return [{ value: "IN_PRODUCTION", label: "Mark In Production" }];
  }
  if (status === "IN_PRODUCTION") {
    return [{ value: "FULFILLED", label: "Mark Fulfilled" }];
  }
  return [];
}

export async function loader({ request, params }: LoaderFunctionArgs) {
  const { session, admin } = await authenticate.admin(request);
  const id = params.id || "";
  const result = await getCreatorOrderItem(session.shop, id);
  console.info("creator_order_detail_loader", {
    id,
    shop: session.shop,
    itemFound: Boolean(result.item),
    requestUrl: new URL(request.url).pathname,
  });
  const shopify = admin
    ? await shopifyOrderAdminDetails({
        orderId: result.item.shopifyOrderId,
        lineItemId: result.item.shopifyLineItemId,
        client: new AdminGraphqlClient(admin),
      })
    : {
        order: null,
        lineItem: null,
        diagnostics: {
          normalizedOrderId: result.item.shopifyOrderId,
          graphqlStatus: 0,
          graphqlOk: false,
          protectedDataIssue: false,
          orderFound: false,
          customerAvailable: false,
          customerEmailAvailable: false,
          phoneAvailable: false,
          shippingAvailable: false,
          message: "Live Shopify order details unavailable.",
        },
      };
  const sale = result.item.creatorSale;
  const netSale = sale
    ? sale.grossSalesAmount.minus(sale.refundedSalesAmount)
    : null;
  const commission = sale
    ? creatorEarning(netSale!, sale.commissionRateBps)
    : null;
  const productionMetadata = creatorProductionMetadataFromAttributes(
    shopify.lineItem?.customAttributes,
  );
  return {
    shop: session.shop,
    shopifyOrderUrl: shopifyAdminOrderUrl(
      session.shop,
      result.item.shopifyOrderId,
    ),
    shopifyOrder: shopify.order,
    shopifyLineItem: shopify.lineItem,
    shopifyDiagnostics: shopify.diagnostics,
    publicCollectionUrl: result.publicCollectionUrl,
    publicProductUrl: result.publicProductUrl,
    order: {
      id: result.item.id,
      orderName:
        shopify.order?.name ||
        result.item.shopifyOrderName ||
        result.item.shopifyOrderId.split("/").pop(),
      shopifyOrderId: result.item.shopifyOrderId,
      shopifyLineItemId: result.item.shopifyLineItemId,
      creatorProductTitle: result.item.creatorProductTitleSnapshot,
      creatorName: result.item.creatorNameSnapshot,
      customerSnapshot:
        result.item.customerDisplayNameSnapshot || "Managed in Shopify",
      variantTitle: creatorOrderVariantLabel(result.item),
      quantity: result.item.quantity,
      unitPrice: formatDecimalMoney(
        result.item.unitPrice,
        result.item.currencyCode,
      ),
      lineSubtotal: formatDecimalMoney(
        result.item.lineSubtotal,
        result.item.currencyCode,
      ),
      currencyCode: result.item.currencyCode,
      creatorPreviewUrl:
        result.item.creatorPreviewUrl ||
        result.item.creatorProduct.previewUrl ||
        null,
      pitchprintProjectId: result.item.pitchprintProjectId,
      productionMetadata,
      productionFiles: result.item.pitchprintProjectId
        ? {
            status: "Ready",
            pdfUrl: `/app/creator-orders/${result.item.id}/production-file?format=pdf`,
            pngUrl: `/app/creator-orders/${result.item.id}/production-file?format=png`,
          }
        : {
            status: "Unavailable",
            pdfUrl: null,
            pngUrl: null,
          },
      productionStatus: result.item.productionStatus,
      legalActions: legalStatusActions(result.item.productionStatus),
      productionNotes: result.item.productionNotes || "",
      readyAt: result.item.readyAt,
      productionStartedAt: result.item.productionStartedAt,
      fulfilledAt: result.item.fulfilledAt,
      cancelledAt: result.item.cancelledAt,
      baseShopifyProductId: result.item.baseShopifyProductId,
      baseShopifyVariantId: result.item.baseShopifyVariantId,
      creator: {
        id: result.item.creator.id,
        displayName: result.item.creator.displayName,
        handle: result.item.creator.handle,
        profileImageUrl: result.item.creator.profileImageUrl,
      },
      creatorProduct: {
        id: result.item.creatorProduct.id,
        title: result.item.creatorProduct.title,
      },
      sale: sale
        ? {
            id: sale.id,
            gross: formatDecimalMoney(sale.grossSalesAmount, sale.currencyCode),
            refunded: formatDecimalMoney(
              sale.refundedSalesAmount,
              sale.currencyCode,
            ),
            net: formatDecimalMoney(netSale!, sale.currencyCode),
            commissionRatePercent: sale.commissionRateBps / 100,
            commission: formatDecimalMoney(commission!, sale.currencyCode),
            adjustments: sale.adjustments.map((adjustment) => ({
              id: adjustment.id,
              amount: formatDecimalMoney(
                adjustment.salesAmount,
                sale.currencyCode,
              ),
              quantity: adjustment.quantity,
              createdAt: adjustment.createdAt,
            })),
          }
        : null,
    },
  };
}

export async function action({ request, params }: ActionFunctionArgs) {
  const { session } = await authenticate.admin(request);
  const form = await request.formData();
  await updateCreatorOrderProduction({
    shop: session.shop,
    id: params.id || "",
    status: form.get("status") ? String(form.get("status")) : null,
    notes: form.get("productionNotes")
      ? String(form.get("productionNotes"))
      : null,
    adminId: session.id,
  });
  return { ok: true, message: "Creator order updated." };
}

export default function CreatorOrderDetail() {
  const { languageTag, t, text } = useLocalization();
  const {
    order,
    shopifyOrder,
    shopifyLineItem,
    shopifyDiagnostics,
    shopifyOrderUrl,
    publicCollectionUrl,
    publicProductUrl,
  } = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();
  const [downloading, setDownloading] = useState<DownloadState>(null);
  const [downloadMessage, setDownloadMessage] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const customerName =
    shopifyOrder?.customer?.displayName ||
    shopifyOrder?.shippingAddress?.name ||
    order.customerSnapshot;
  const customerEmail =
    shopifyOrder?.customer?.email || shopifyOrder?.email || null;
  const customerPhone =
    shopifyOrder?.customer?.phone ||
    shopifyOrder?.phone ||
    shopifyOrder?.shippingAddress?.phone ||
    null;
  const shippingLines = [
    shopifyOrder?.shippingAddress?.name,
    shopifyOrder?.shippingAddress?.company,
    shopifyOrder?.shippingAddress?.address1,
    shopifyOrder?.shippingAddress?.address2,
    [
      shopifyOrder?.shippingAddress?.zip,
      shopifyOrder?.shippingAddress?.city,
      shopifyOrder?.shippingAddress?.provinceCode ||
        shopifyOrder?.shippingAddress?.province,
    ]
      .filter(Boolean)
      .join(" "),
    shopifyOrder?.shippingAddress?.country,
  ].filter(Boolean);

  async function handleProductionFileDownload(format: ProductionFileFormat) {
    setDownloading(format);
    setDownloadMessage(null);
    try {
      const result = await downloadCreatorProductionFile({
        creatorOrderItemId: order.id,
        format,
      });
      const message = productionFileSuccessMessage(format, result.contentType);
      setDownloadMessage(message);
      showAdminToast(message);
    } catch (error) {
      const code = error instanceof Error ? error.message : "NETWORK_ERROR";
      const message = productionFileErrorMessage(code);
      setDownloadMessage(message);
      showAdminToast(message, true);
    } finally {
      setDownloading(null);
    }
  }

  return (
    <s-page
      heading={t("admin.generated.creator_orders_id.creator_order_99cc08d")}
    >
      <AdminStyles />
      <div
        className="creator-admin-page creator-order-detail-page"
        data-page="creator-order-detail"
      >
        <header className="creator-order-detail-header">
          <div>
            <nav
              className="creator-orders-breadcrumb"
              aria-label={t(
                "admin.generated.creator_orders_id.breadcrumb_c766e66",
              )}
            >
              <Link
                to="/app"
                aria-label={t(
                  "admin.generated.creator_orders_id.dashboard_d87f47b",
                )}
              >
                {t("admin.generated.creator_orders_id.home_70f8bb9")}
              </Link>
              <span aria-hidden="true">&gt;</span>
              <Link to="/app/creator-orders">
                {t("admin.generated.creator_orders_id.orders_cded093")}
              </Link>
              <span aria-hidden="true">&gt;</span>
              <strong>
                {t("admin.generated.creator_orders_id.creator_order_99cc08d")}
              </strong>
            </nav>
            <h1>
              {t("admin.generated.creator_orders_id.creator_order_99cc08d")}
            </h1>
          </div>
          <Link
            className="creator-order-detail-menu"
            to="/app/creator-orders"
            aria-label={t(
              "admin.generated.creator_orders_id.back_to_creator_orders_e04f939",
            )}
          >
            <span>
              {t(
                "admin.generated.creator_orders_id.back_to_creator_orders_e04f939",
              )}
            </span>
          </Link>
        </header>
        {actionData?.message ? (
          <div className="creator-admin-message">
            {text(actionData.message)}
          </div>
        ) : null}
        {downloadMessage ? (
          <div className="creator-admin-message">{downloadMessage}</div>
        ) : null}
        {shopifyDiagnostics.message ? (
          <div className="creator-admin-warning">
            {shopifyDiagnostics.message}
          </div>
        ) : null}

        <section className="creator-order-detail-layout">
          <div className="creator-order-main-column">
            <article className="creator-admin-panel">
              <h2>
                {t(
                  "admin.generated.creator_orders_id.customer_shipping_cc85263",
                )}
              </h2>
              {shopifyOrder?.customer || shopifyOrder?.shippingAddress ? (
                <div className="creator-order-customer-grid">
                  <div>
                    <span className="creator-card-label">
                      {t("admin.generated.creator_orders_id.customer_0e85749")}
                    </span>
                    <strong>{customerName}</strong>
                    <p>{customerEmail || "Email managed in Shopify"}</p>
                    <p>{customerPhone || "Phone managed in Shopify"}</p>
                  </div>
                  <div>
                    <span className="creator-card-label">
                      {t(
                        "admin.generated.creator_orders_id.shipping_address_dbd7c38",
                      )}
                    </span>
                    {shippingLines.length ? (
                      shippingLines.map((line) => <p key={line}>{line}</p>)
                    ) : (
                      <p>
                        {t(
                          "admin.generated.creator_orders_id.shipping_details_are_managed_in_shopify_22b39c0",
                        )}
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="dashboard-empty">
                  <strong>
                    {t(
                      "admin.generated.creator_orders_id.customer_details_are_managed_in_shopify_7d80384",
                    )}
                  </strong>
                  <span className="dashboard-muted">
                    {t(
                      "admin.generated.creator_orders_id.open_the_shopify_order_for_customer_and_shipping_detai_8a9ac16",
                    )}
                  </span>
                </div>
              )}
              <a
                className="creator-action-link"
                href={shopifyOrderUrl}
                target="_blank"
                rel="noreferrer"
              >
                {t(
                  "admin.generated.creator_orders_id.open_shopify_order_29fbb82",
                )}
              </a>
            </article>

            <article className="creator-admin-panel creator-order-design-panel">
              <div>
                <span className="creator-card-label">
                  {t(
                    "admin.generated.creator_orders_id.creator_design_1a45618",
                  )}
                </span>
                <h2>{order.creatorProductTitle}</h2>
                <p>
                  {t(
                    "admin.generated.creator_orders_id.artwork_identity_is_locked_to_the_purchased_pitchprint_116a46b",
                  )}
                </p>
              </div>
              {order.creatorPreviewUrl ? (
                <img
                  src={order.creatorPreviewUrl}
                  alt={order.creatorProductTitle}
                  className="creator-admin-preview"
                />
              ) : (
                <div className="dashboard-empty">
                  <strong>
                    {t(
                      "admin.generated.creator_orders_id.design_preview_unavailable_4bba3cf",
                    )}
                  </strong>
                </div>
              )}
              <div className="creator-order-info-grid">
                <span>
                  <strong>
                    {t("admin.generated.creator_orders_id.creator_817b79b")}
                  </strong>
                  {order.creatorName}
                </span>
                <span>
                  <strong>
                    {t("admin.generated.creator_orders_id.variant_cc91b1e")}
                  </strong>
                  {order.variantTitle}
                </span>
                <span>
                  <strong>
                    {t("admin.generated.creator_orders_id.quantity_44f6af6")}
                  </strong>
                  {order.quantity}
                </span>
                <span>
                  <strong>
                    {t("admin.generated.creator_orders_id.order_line_06b7d71")}
                  </strong>
                  {shopifyLineItem?.name || order.lineSubtotal}
                </span>
                {order.productionMetadata ? (
                  <>
                    <span>
                      <strong>
                        {t("admin.generated.creator_orders_id.color_1d0c830")}
                      </strong>
                      {order.productionMetadata.fixedColor || "-"}
                    </span>
                    <span>
                      <strong>
                        {t(
                          "admin.generated.creator_orders_id.printing_method_212d080",
                        )}
                      </strong>
                      {order.productionMetadata.productionMethod || "-"}
                    </span>
                    <span>
                      <strong>
                        {t(
                          "admin.generated.creator_orders_id.embroidery_artwork_17f5bc4",
                        )}
                      </strong>
                      {order.productionMetadata.embroiderySubtype ===
                      "TEXT_ONLY"
                        ? "Text only"
                        : order.productionMetadata.embroiderySubtype ===
                            "IMAGE_OR_LOGO"
                          ? "Image / Logo"
                          : "-"}
                    </span>
                    <span>
                      <strong>
                        {t(
                          "admin.generated.creator_orders_id.designed_placements_f9bff92",
                        )}
                      </strong>
                      {order.productionMetadata.placementCount || "-"}
                    </span>
                  </>
                ) : null}
              </div>
              <div className="creator-order-files">
                <div>
                  <span className="creator-card-label">
                    {t(
                      "admin.generated.creator_orders_id.design_files_a75749a",
                    )}
                  </span>
                  <strong>
                    {order.productionFiles.status === "Ready"
                      ? "PitchPrint project found"
                      : "Design file unavailable"}
                  </strong>
                  {order.productionFiles.status !== "Ready" ? (
                    <p>
                      {t(
                        "admin.generated.creator_orders_id.no_pitchprint_project_was_stored_for_this_historical_o_cc37119",
                      )}
                    </p>
                  ) : null}
                </div>
                <div className="creator-link-row">
                  {order.creatorPreviewUrl ? (
                    <button
                      className="creator-action-link"
                      type="button"
                      onClick={() => setPreviewOpen(true)}
                    >
                      {t(
                        "admin.generated.creator_orders_id.preview_design_e29da94",
                      )}
                    </button>
                  ) : null}
                  {order.productionFiles.pdfUrl ? (
                    <button
                      className="creator-action-link"
                      type="button"
                      disabled={downloading === "pdf"}
                      onClick={() => handleProductionFileDownload("pdf")}
                    >
                      {downloading === "pdf"
                        ? "Generating PDF..."
                        : "Download PDF"}
                    </button>
                  ) : null}
                  {order.productionFiles.pngUrl ? (
                    <button
                      className="creator-action-link"
                      type="button"
                      disabled={downloading === "png"}
                      onClick={() => handleProductionFileDownload("png")}
                    >
                      {downloading === "png"
                        ? "Preparing PNG Package..."
                        : "Download PNG Package"}
                    </button>
                  ) : null}
                </div>
              </div>
            </article>

            <article className="creator-admin-panel">
              <h2>
                {t(
                  "admin.generated.creator_orders_id.order_information_0aacab8",
                )}
              </h2>
              <dl className="creator-detail-list">
                <dt>
                  {t("admin.generated.creator_orders_id.payment_b41a92b")}
                </dt>
                <dd>
                  {shopifyOrder?.displayFinancialStatus || "Managed in Shopify"}
                </dd>
                <dt>
                  {t("admin.generated.creator_orders_id.fulfillment_3ce37f1")}
                </dt>
                <dd>
                  {shopifyOrder?.displayFulfillmentStatus ||
                    "Managed in Shopify"}
                </dd>
                <dt>
                  {t("admin.generated.creator_orders_id.unit_price_1eea68d")}
                </dt>
                <dd>{order.unitPrice}</dd>
                <dt>
                  {t("admin.generated.creator_orders_id.line_subtotal_a6a6dc6")}
                </dt>
                <dd>{order.lineSubtotal}</dd>
                <dt>
                  {t(
                    "admin.generated.creator_orders_id.shopify_created_82d1a35",
                  )}
                </dt>
                <dd>{dateLabel(shopifyOrder?.createdAt, languageTag)}</dd>
              </dl>
            </article>
          </div>

          <aside className="creator-order-side-column">
            <article className="creator-admin-panel creator-order-sticky">
              <h2>
                {t(
                  "admin.generated.creator_orders_id.production_status_d5847a4",
                )}
              </h2>
              <span
                className={`creator-order-badge creator-order-badge--${order.productionStatus.toLowerCase()}`}
              >
                {statusLabel(order.productionStatus)}
              </span>
              <Form method="post" className="creator-decision-form">
                <label>
                  <span>
                    {t(
                      "admin.generated.creator_orders_id.internal_production_notes_81702e4",
                    )}
                  </span>
                  <textarea
                    name="productionNotes"
                    defaultValue={order.productionNotes}
                    maxLength={2000}
                  />
                </label>
                <div className="creator-link-row">
                  {order.legalActions.map((action) => (
                    <SubmitButton
                      key={action.value}
                      name="status"
                      value={action.value}
                    >
                      {text(action.label)}
                    </SubmitButton>
                  ))}
                  {order.productionStatus !== "FULFILLED" &&
                  order.productionStatus !== "CANCELLED" ? (
                    <SubmitButton
                      name="status"
                      value="CANCELLED"
                      confirmMessage={t("admin.orders.cancelProductionConfirm")}
                    >
                      {t("admin.generated.creator_orders_id.cancel_77dfd21")}
                    </SubmitButton>
                  ) : null}
                  <SubmitButton>
                    {t("admin.generated.creator_orders_id.save_note_8d554b2")}
                  </SubmitButton>
                </div>
              </Form>
            </article>

            <article className="creator-admin-panel">
              <h2>
                {t("admin.generated.creator_orders_id.commission_4bfc46b")}
              </h2>
              {order.sale ? (
                <dl className="creator-detail-list">
                  <dt>
                    {t("admin.generated.creator_orders_id.sale_value_f9a6c53")}
                  </dt>
                  <dd>{order.sale.gross}</dd>
                  <dt>
                    {t("admin.generated.creator_orders_id.adjustment_7f0496a")}
                  </dt>
                  <dd>{order.sale.refunded}</dd>
                  <dt>
                    {t("admin.generated.creator_orders_id.net_sale_8cc18b0")}
                  </dt>
                  <dd>{order.sale.net}</dd>
                  <dt>
                    {t(
                      "admin.generated.creator_orders_id.commission_rate_90b3856",
                    )}
                  </dt>
                  <dd>{order.sale.commissionRatePercent}%</dd>
                  <dt>
                    {t(
                      "admin.generated.creator_orders_id.creator_earning_3ed1092",
                    )}
                  </dt>
                  <dd>{order.sale.commission}</dd>
                  <dt>
                    {t("admin.generated.creator_orders_id.payout_9bb3969")}
                  </dt>
                  <dd>
                    {t("admin.generated.creator_orders_id.pending_96f608c")}
                  </dd>
                </dl>
              ) : (
                <div className="dashboard-empty">
                  {t(
                    "admin.generated.creator_orders_id.creatorsale_missing_3bd849d",
                  )}
                </div>
              )}
            </article>

            <article className="creator-admin-panel">
              <h2>{t("admin.generated.creator_orders_id.creator_817b79b")}</h2>
              <div className="creator-application-main">
                {order.creator.profileImageUrl ? (
                  <img src={order.creator.profileImageUrl} alt="" />
                ) : (
                  <span>{order.creatorName.slice(0, 2).toUpperCase()}</span>
                )}
                <div>
                  <h3>{order.creatorName}</h3>
                  <p>@{order.creator.handle}</p>
                </div>
              </div>
              <div className="creator-link-row">
                <Link className="creator-action-link" to="/app/creators">
                  {t("admin.generated.creator_orders_id.view_creator_5c25f0b")}
                </Link>
                <Link
                  className="creator-action-link"
                  to="/app/creator-products?status=ALL"
                >
                  {t(
                    "admin.generated.creator_orders_id.view_creatorproduct_2d1642e",
                  )}
                </Link>
                {publicProductUrl ? (
                  <a className="creator-action-link" href={publicProductUrl}>
                    {t(
                      "admin.generated.creator_orders_id.view_public_product_0d457fa",
                    )}
                  </a>
                ) : null}
                {publicCollectionUrl ? (
                  <a className="creator-action-link" href={publicCollectionUrl}>
                    {t(
                      "admin.generated.creator_orders_id.view_creator_collection_c80f591",
                    )}
                  </a>
                ) : null}
              </div>
            </article>

            <article className="creator-admin-panel">
              <h2>{t("admin.generated.creator_orders_id.timeline_018514a")}</h2>
              <ol className="creator-order-timeline">
                <li>
                  <strong>
                    {t(
                      "admin.generated.creator_orders_id.order_received_4c8a5e5",
                    )}
                  </strong>
                  <span>{dateLabel(shopifyOrder?.createdAt, languageTag)}</span>
                </li>
                <li>
                  <strong>
                    {t(
                      "admin.generated.creator_orders_id.creator_sale_recorded_020ff63",
                    )}
                  </strong>
                  <span>{order.sale ? "Recorded" : "Missing"}</span>
                </li>
                <li>
                  <strong>
                    {t(
                      "admin.generated.creator_orders_id.ready_for_production_abb85d1",
                    )}
                  </strong>
                  <span>{dateLabel(order.readyAt, languageTag)}</span>
                </li>
                <li>
                  <strong>
                    {t(
                      "admin.generated.creator_orders_id.production_started_090d145",
                    )}
                  </strong>
                  <span>{dateLabel(order.productionStartedAt, languageTag)}</span>
                </li>
                <li>
                  <strong>
                    {t("admin.generated.creator_orders_id.fulfilled_263ea20")}
                  </strong>
                  <span>{dateLabel(order.fulfilledAt, languageTag)}</span>
                </li>
              </ol>
            </article>
          </aside>
        </section>

        <details className="creator-admin-details creator-admin-panel">
          <summary>
            {t("admin.generated.creator_orders_id.diagnostics_3af2279")}
          </summary>
          <dl className="creator-detail-list">
            <dt>
              {t(
                "admin.generated.creator_orders_id.creatororderitem_id_3afd569",
              )}
            </dt>
            <dd>{order.id}</dd>
            <dt>
              {t("admin.generated.creator_orders_id.creatorproduct_id_a9f2c9b")}
            </dt>
            <dd>{order.creatorProduct.id}</dd>
            <dt>{t("admin.generated.creator_orders_id.creator_id_bba532d")}</dt>
            <dd>{order.creator.id}</dd>
            <dt>
              {t("admin.generated.creator_orders_id.shopify_order_gid_72219c4")}
            </dt>
            <dd>{shopifyDiagnostics.normalizedOrderId}</dd>
            <dt>
              {t(
                "admin.generated.creator_orders_id.stored_shopify_order_id_3050e55",
              )}
            </dt>
            <dd>{order.shopifyOrderId}</dd>
            <dt>
              {t(
                "admin.generated.creator_orders_id.shopify_line_item_id_16527cb",
              )}
            </dt>
            <dd>{order.shopifyLineItemId}</dd>
            <dt>
              {t(
                "admin.generated.creator_orders_id.pitchprint_project_id_f1c5273",
              )}
            </dt>
            <dd>{order.pitchprintProjectId || "-"}</dd>
            <dt>
              {t(
                "admin.generated.creator_orders_id.pitchprint_design_id_6690752",
              )}
            </dt>
            <dd>{order.productionMetadata?.pitchprintDesignId || "-"}</dd>
            <dt>
              {t(
                "admin.generated.creator_orders_id.pitchprint_master_project_id_4239402",
              )}
            </dt>
            <dd>
              {order.productionMetadata?.pitchprintMasterProjectId || "-"}
            </dd>
            <dt>
              {t("admin.generated.creator_orders_id.customer_access_aaae346")}
            </dt>
            <dd>
              {t("admin.generated.creator_orders_id.name_71dd2ef")}
              {shopifyDiagnostics.customerAvailable
                ? "Available"
                : "Not Available"}
              {t("admin.generated.creator_orders_id.email_abce86b")}{" "}
              {shopifyDiagnostics.customerEmailAvailable
                ? "Available"
                : "Not Available"}
              {t("admin.generated.creator_orders_id.phone_d6eb7a4")}{" "}
              {shopifyDiagnostics.phoneAvailable
                ? "Available"
                : "Not Available"}
              {t("admin.generated.creator_orders_id.shipping_ee23bd6")}{" "}
              {shopifyDiagnostics.shippingAvailable
                ? "Available"
                : "Not Available"}
            </dd>
            <dt>
              {t("admin.generated.creator_orders_id.base_variant_id_4f5b1cd")}
            </dt>
            <dd>{shortId(order.baseShopifyVariantId)}</dd>
          </dl>
        </details>
        {previewOpen && order.creatorPreviewUrl ? (
          <div
            className="creator-preview-modal"
            role="dialog"
            aria-modal="true"
            aria-label={t(
              "admin.generated.creator_orders_id.creator_design_preview_3cc1aac",
            )}
          >
            <button
              className="creator-preview-modal-backdrop"
              type="button"
              aria-label={t(
                "admin.generated.creator_orders_id.close_preview_baa5503",
              )}
              onClick={() => setPreviewOpen(false)}
            />
            <div className="creator-preview-modal-content">
              <button
                className="creator-preview-modal-close"
                type="button"
                onClick={() => setPreviewOpen(false)}
              >
                {t("admin.generated.creator_orders_id.close_bbfa773")}
              </button>
              <img
                src={order.creatorPreviewUrl}
                alt={order.creatorProductTitle}
              />
            </div>
          </div>
        ) : null}
      </div>
    </s-page>
  );
}

export function ErrorBoundary() {
  const { t } = useLocalization();
  return (
    <SafeAdminError
      heading={t("admin.generated.creator_orders_id.creator_order_99cc08d")}
    />
  );
}
