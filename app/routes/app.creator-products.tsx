import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";
import { Form, Link, useActionData, useLoaderData } from "react-router";
import {
  AdminStyles,
  SafeAdminError,
  StatusBadge,
  SubmitButton,
} from "../components/admin-ui";
import { authenticate } from "../shopify.server";
import { AdminGraphqlClient } from "../services/shopify-graphql.server";
import { useLocalization } from "../localization";
import {
  listCreatorProductsForAdmin,
  cleanupCreatorProductAsAdmin,
  moderateCreatorContentAsAdmin,
  moderateCreatorProductAsAdmin,
} from "../services/creator-products.server";
import {
  creatorProductPublishingRecoveryMessage,
  publishCreatorProductToShopify,
} from "../services/creator-product-publishing.server";

const FILTERS = [
  "PENDING",
  "PUBLISHED",
  "REJECTED",
  "DRAFT",
  "ARCHIVED",
  "ALL",
] as const;

function formatDate(value: string | Date | null | undefined) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

function projectLabel(value: string | null) {
  if (!value) return "-";
  return value.length > 14
    ? `${value.slice(0, 8)}...${value.slice(-4)}`
    : value;
}

function creatorPricingPreview(value: string) {
  try {
    const preview = JSON.parse(value) as {
      pricingMode?: string;
      productionMethod?: string;
      embroiderySubtype?: string | null;
      placementCount?: number;
      surchargeMinor?: string;
      productionCostMinor?: string;
      currencyCode?: string;
      variants?: Array<{
        baseVariantId?: string;
        size?: string;
        basePrice?: string;
        finalPrice?: string;
      }>;
    };
    return preview.pricingMode === "BAKED_IN_V1" ? preview : null;
  } catch {
    return null;
  }
}

function minorAmount(value: string | undefined) {
  try {
    const minor = BigInt(value || "0");
    return `${minor / 100n}.${(minor % 100n).toString().padStart(2, "0")}`;
  } catch {
    return "-";
  }
}

export async function loader({ request }: LoaderFunctionArgs) {
  const { session } = await authenticate.admin(request);
  const url = new URL(request.url);
  const status = url.searchParams.get("status")?.toUpperCase() || "PENDING";
  const selected = FILTERS.includes(status as (typeof FILTERS)[number])
    ? status
    : "PENDING";
  const products = await listCreatorProductsForAdmin(
    session.shop,
    selected === "ALL" ? null : selected,
  );
  return { products, selected };
}

export async function action({ request }: ActionFunctionArgs) {
  const { admin, session } = await authenticate.admin(request);
  const form = await request.formData();
  const decision = String(form.get("decision") || "");
  const creatorProductId = String(form.get("creatorProductId") || "");
  if (decision === "UPDATE_CREATOR_CONTENT") {
    const product = await moderateCreatorContentAsAdmin(
      session.shop,
      session.id || null,
      {
        creatorProductId,
        creatorContentTags: String(form.get("creatorContentTags") || "")
          .split(/[,\n]/u)
          .map((tag) => tag.trim())
          .filter(Boolean),
        creatorContentHiddenByAdmin: form
          .getAll("creatorContentHiddenByAdmin")
          .map(String)
          .includes("true"),
      },
    );
    return {
      ok: true,
      message: product.creatorContentHiddenByAdmin
        ? "Product hidden from Creator Content only; publication and buying remain unchanged."
        : "Creator Content tags and visibility restored.",
    };
  }
  if (decision === "ARCHIVE" || decision === "DELETE") {
    const result = await cleanupCreatorProductAsAdmin(
      session.shop,
      session.id || null,
      creatorProductId,
      decision,
      new AdminGraphqlClient(admin),
    );
    return {
      ok: true,
      message: result.hardDeleted
        ? "Creator Product permanently deleted after dependency checks."
        : "Creator Product archived; order and financial history remain preserved.",
    };
  }
  let product;
  if (decision === "PUBLISHED") {
    try {
      product = await publishCreatorProductToShopify(
        session.shop,
        creatorProductId,
        new AdminGraphqlClient(admin),
      );
    } catch (error) {
      const recoveryMessage = creatorProductPublishingRecoveryMessage(error);
      if (recoveryMessage) {
        return {
          ok: false,
          code: "CREATOR_SHARED_INVENTORY_SETUP_FAILED",
          message: recoveryMessage,
        };
      }
      throw error;
    }
  } else {
    product = await moderateCreatorProductAsAdmin(
      session.shop,
      session.id || null,
      {
        creatorProductId,
        decision,
        rejectionReason: form.get("rejectionReason"),
      },
    );
  }
  return {
    ok: true,
    message:
      product.status === "PUBLISHED"
        ? "Creator Product approved and published to the Custom House marketplace."
        : "Creator Product rejected.",
  };
}

export default function CreatorProductsAdmin() {
  const { t, text } = useLocalization();
  const { products, selected } = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();

  return (
    <s-page
      heading={t("admin.generated.creator_products.creator_products_79084b1")}
    >
      <AdminStyles />
      <div className="creator-admin-page">
        <header className="creator-admin-header">
          <div>
            <span className="creator-admin-eyebrow">
              {t("admin.generated.creator_products.creator_operations_fea4e34")}
            </span>
            <h1>
              {t("admin.generated.creator_products.creator_products_79084b1")}
            </h1>
            <p>
              {t(
                "admin.generated.creator_products.review_submitted_pitchprint_creator_drafts_and_publish_f746637",
              )}
            </p>
          </div>
          <Link
            to="/app/creator-products/compatibility"
            className="creator-action-link"
          >
            {t(
              "admin.generated.creator_products.compatibility_legacy_repair_7d43013",
            )}
          </Link>
        </header>
        {actionData && !actionData.ok ? (
          <s-banner tone="critical">{text(actionData.message)}</s-banner>
        ) : null}
        {actionData?.ok && actionData.message && (
          <div className="creator-admin-message">
            {text(actionData.message)}
          </div>
        )}
        <section className="creator-admin-panel">
          <div className="creator-section-heading">
            <div>
              <h2>
                {selected === "ALL" ? "All" : selected}
                {t("admin.generated.creator_products.creator_products_79084b1")}
              </h2>
              <p>
                {t(
                  "admin.generated.creator_products.approval_makes_the_creator_product_visible_in_the_crea_b373aea",
                )}
              </p>
            </div>
            <div className="creator-link-row">
              {FILTERS.map((filter) => (
                <Link
                  key={filter}
                  to={`/app/creator-products?status=${filter}`}
                  className="creator-table-link"
                >
                  {filter}
                </Link>
              ))}
            </div>
          </div>
          {products.length ? (
            <div className="creator-application-list">
              {products.map((product) => {
                const pricing = creatorPricingPreview(
                  product.creatorPricingPreviewJson || "{}",
                );
                return (
                  <article
                    className="creator-application-card"
                    key={product.id}
                  >
                    <div className="creator-application-main">
                      {product.previewUrl?.startsWith("https://") ? (
                        <img src={product.previewUrl} alt="" />
                      ) : (
                        <span>CP</span>
                      )}
                      <div>
                        <h3>{product.title}</h3>
                        <p>{product.baseProductTitle}</p>
                        <small>
                          {t("admin.generated.creator_products.id_d789a1e")}
                          {product.id}
                        </small>
                      </div>
                    </div>
                    <div className="creator-application-details">
                      <StatusBadge status={product.status} />
                      <p>
                        {t("admin.generated.creator_products.creator_cb07f36")}
                        <strong>{product.creator.displayName}</strong> @
                        {product.creator.handle}
                      </p>
                      <p>
                        {t("admin.generated.creator_products.customer_5e0d736")}
                        {product.creator.customerId}
                      </p>
                      <p>
                        {t(
                          "admin.generated.creator_products.base_product_06d1196",
                        )}
                        {product.shopifyProductId}
                      </p>
                      <p>
                        {t(
                          "admin.generated.creator_products.pitchprint_project_51393d3",
                        )}
                        {projectLabel(product.pitchprintProjectId)}
                      </p>
                      {product.publishedShopifyProductId ? (
                        <p>
                          {t(
                            "admin.generated.creator_products.shopify_product_5a236bd",
                          )}
                          {product.publishedShopifyProductId}
                        </p>
                      ) : null}
                      {product.publishedShopifyProductUrl ? (
                        <p>
                          {t(
                            "admin.generated.creator_products.product_url_cab4797",
                          )}{" "}
                          <a href={product.publishedShopifyProductUrl}>
                            {product.publishedShopifyProductUrl}
                          </a>
                        </p>
                      ) : null}
                      <p>
                        {t(
                          "admin.generated.creator_products.submitted_100a588",
                        )}
                        {formatDate(product.submittedAt)}
                      </p>
                      <p>
                        {t(
                          "admin.generated.creator_products.published_8906adc",
                        )}
                        {formatDate(product.publishedAt)}
                      </p>
                      {product.creatorPricingMode ? (
                        <p>
                          {t(
                            "admin.generated.creator_products.pricing_mode_fb2ed78",
                          )}
                          <strong>{product.creatorPricingMode}</strong>
                        </p>
                      ) : null}
                      {pricing ? (
                        <div className="creator-pricing-preview">
                          <p>
                            {t(
                              "admin.generated.creator_products.expected_pricing_aa13ce0",
                            )}
                            <strong>{pricing.productionMethod}</strong>
                            {pricing.embroiderySubtype
                              ? ` / ${pricing.embroiderySubtype}`
                              : ""}
                            {` / ${pricing.placementCount || 0} placement(s)`}
                          </p>
                          <p>
                            {t(
                              "admin.generated.creator_products.surcharge_4f09ec5",
                            )}
                            {minorAmount(pricing.surchargeMinor)}{" "}
                            {pricing.currencyCode || ""}
                            {t(
                              "admin.generated.creator_products.per_placement_production_total_42d08ec",
                            )}
                            {minorAmount(pricing.productionCostMinor)}{" "}
                            {pricing.currencyCode || ""}
                          </p>
                          <ul>
                            {(pricing.variants || []).map((variant) => (
                              <li key={variant.baseVariantId || variant.size}>
                                {variant.size || "Variant"}: {variant.basePrice}{" "}
                                → {variant.finalPrice}{" "}
                                {pricing.currencyCode || ""}
                              </li>
                            ))}
                          </ul>
                          <small>
                            {t(
                              "admin.generated.creator_products.publishing_recalculates_these_prices_from_fresh_shopif_6b7a3e2",
                            )}
                          </small>
                        </div>
                      ) : null}
                      <div className="creator-pricing-preview">
                        <p>
                          {t(
                            "admin.generated.creator_products.creator_content_fb16e77",
                          )}
                          <strong>
                            {product.creatorContentOptIn ? "Yes" : "No"}
                          </strong>
                          {product.creatorContentHiddenByAdmin
                            ? " · Hidden by admin"
                            : ""}
                        </p>
                        <p>
                          {t("admin.generated.creator_products.tags_b5ddd4e")}
                          {product.creatorContentTags.length
                            ? product.creatorContentTags.join(" · ")
                            : "No tags"}
                        </p>
                        <Form method="post" className="creator-decision-form">
                          <input
                            type="hidden"
                            name="creatorProductId"
                            value={product.id}
                          />
                          <label>
                            <span>
                              {t(
                                "admin.generated.creator_products.creator_content_tags_maximum_5_comma_separated_7f54fc1",
                              )}
                            </span>
                            <input
                              name="creatorContentTags"
                              defaultValue={product.creatorContentTags.join(
                                ", ",
                              )}
                              maxLength={164}
                            />
                          </label>
                          <label>
                            <input
                              type="hidden"
                              name="creatorContentHiddenByAdmin"
                              value="false"
                            />
                            <input
                              type="checkbox"
                              name="creatorContentHiddenByAdmin"
                              value="true"
                              defaultChecked={
                                product.creatorContentHiddenByAdmin
                              }
                            />{" "}
                            {t(
                              "admin.generated.creator_products.hide_from_creator_content_only_98c879b",
                            )}
                          </label>
                          <SubmitButton
                            name="decision"
                            value="UPDATE_CREATOR_CONTENT"
                          >
                            {t(
                              "admin.generated.creator_products.save_creator_content_settings_304a7ef",
                            )}
                          </SubmitButton>
                        </Form>
                      </div>
                      {product.rejectionReason ? (
                        <p>
                          {t(
                            "admin.generated.creator_products.rejection_reason_0b74751",
                          )}
                          {product.rejectionReason}
                        </p>
                      ) : null}
                    </div>
                    {product.status === "PENDING" ? (
                      <div className="creator-review-actions">
                        <Form method="post" className="creator-decision-form">
                          <input
                            type="hidden"
                            name="creatorProductId"
                            value={product.id}
                          />
                          <label>
                            <span>
                              {t(
                                "admin.generated.creator_products.rejection_reason_ee59042",
                              )}
                            </span>
                            <input
                              name="rejectionReason"
                              placeholder={t(
                                "admin.generated.creator_products.required_only_when_rejecting_0ffe6d3",
                              )}
                            />
                          </label>
                          <div>
                            <SubmitButton
                              name="decision"
                              value="PUBLISHED"
                              confirmMessage="Approve and publish this Creator Product with the displayed production cost baked into every Shopify variant price?"
                            >
                              {t(
                                "admin.generated.creator_products.approve_7b2c7f1",
                              )}
                            </SubmitButton>
                            <SubmitButton
                              name="decision"
                              value="REJECTED"
                              confirmMessage="Reject this Creator Product? The reason will be shown to the creator."
                            >
                              {t(
                                "admin.generated.creator_products.reject_2b03b59",
                              )}
                            </SubmitButton>
                          </div>
                        </Form>
                      </div>
                    ) : null}
                    {["PUBLISHED", "DRAFT", "REJECTED", "ARCHIVED"].includes(
                      product.status,
                    ) ? (
                      <div className="creator-review-actions">
                        <Form method="post" className="creator-decision-form">
                          <input
                            type="hidden"
                            name="creatorProductId"
                            value={product.id}
                          />
                          <p>
                            {t(
                              "admin.generated.creator_products.cleanup_checks_linked_orders_and_financial_history_bef_6341e39",
                            )}
                          </p>
                          <div>
                            {product.status !== "ARCHIVED" ? (
                              <SubmitButton
                                name="decision"
                                value="ARCHIVE"
                                confirmMessage="Archive this Creator Product? It will leave normal active views and public purchase flow while history is preserved."
                              >
                                {t(
                                  "admin.generated.creator_products.archive_2621c6f",
                                )}
                              </SubmitButton>
                            ) : null}
                            {["DRAFT", "REJECTED", "ARCHIVED"].includes(
                              product.status,
                            ) ? (
                              <SubmitButton
                                name="decision"
                                value="DELETE"
                                confirmMessage="Permanently delete this Creator Product only if it has no order or financial dependencies?"
                              >
                                {t(
                                  "admin.generated.creator_products.delete_if_safe_bbbc6d4",
                                )}
                              </SubmitButton>
                            ) : null}
                          </div>
                        </Form>
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="dashboard-empty">
              <strong>
                {t(
                  "admin.generated.creator_products.no_creator_products_found_9900df4",
                )}
              </strong>
              <span className="dashboard-muted">
                {t(
                  "admin.generated.creator_products.submitted_creator_products_will_appear_here_for_review_4fc9380",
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
      heading={t("admin.generated.creator_products.creator_products_79084b1")}
    />
  );
}
