import { useState } from "react";
import type {
  ActionFunctionArgs,
  HeadersFunction,
  LoaderFunctionArgs,
} from "react-router";
import { Form, Link, useActionData, useLoaderData } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import {
  AdminStyles,
  SafeAdminError,
  SubmitButton,
} from "../components/admin-ui";
import { authenticate } from "../shopify.server";
import { AdminGraphqlClient } from "../services/shopify-graphql.server";
import { DomainError } from "../services/domain";
import {
  applyLegacyCreatorProductRepair,
  getLegacyRepairDetail,
  listLegacyCompatibilityRecords,
  type LegacyVariantEvidence,
} from "../services/creator-product-legacy-remediation.server";
import { cleanupCreatorProductAsAdmin } from "../services/creator-products.server";
import { useLocalization } from "../localization";

function displayMethod(value: string) {
  return value === "EMBROIDERY" ? "Embroidery" : value;
}

function formatDate(value: string | Date | null | undefined) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

function variantColor(variant: LegacyVariantEvidence) {
  return variant.selectedOptions.find((option) =>
    /^(color|colour|farg|färg|farbe|couleur|colore|kleur|kolor|cor)$/i.test(
      option.name,
    ),
  )?.value;
}

export async function loader({ request }: LoaderFunctionArgs) {
  const { admin, session } = await authenticate.admin(request);
  const client = new AdminGraphqlClient(admin);
  const url = new URL(request.url);
  const overview = await listLegacyCompatibilityRecords(session.shop, client);
  if (url.searchParams.get("export") === "json") {
    return new Response(
      JSON.stringify(
        {
          generatedAt: new Date().toISOString(),
          shop: session.shop,
          summary: overview.summary,
          records: overview.records,
        },
        null,
        2,
      ),
      {
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Content-Disposition":
            'attachment; filename="creator-product-compatibility.json"',
        },
      },
    );
  }
  const creatorProductId = url.searchParams.get("productId")?.trim() || null;
  const detail = creatorProductId
    ? await getLegacyRepairDetail(session.shop, creatorProductId, client)
    : null;
  return { overview, detail };
}

export async function action({ request }: ActionFunctionArgs) {
  const { admin, session } = await authenticate.admin(request);
  const client = new AdminGraphqlClient(admin);
  const form = await request.formData();
  const intent = String(form.get("intent") || "");
  const creatorProductId = String(form.get("creatorProductId") || "");
  try {
    if (intent === "repair") {
      const result = await applyLegacyCreatorProductRepair(
        session.shop,
        session.id || null,
        {
          creatorProductId,
          fixedColor: form.get("fixedColor"),
          productionMethod: form.get("productionMethod"),
          placementCount: form.get("placementCount"),
          mappingProductId: form.get("mappingProductId"),
          confirmMapping: form.get("confirmMapping"),
          confirmApply: form.get("confirmApply"),
          republish: form.get("republish"),
        },
        client,
      );
      return {
        ok: result.compatibility.status === "COMPATIBLE",
        message:
          result.compatibility.status === "COMPATIBLE"
            ? "COMPATIBLE — legacy configuration and Shopify product are synchronized."
            : `STILL NEEDS REPAIR — ${result.compatibility.reason}`,
      };
    }
    if (intent === "archive" || intent === "delete") {
      const result = await cleanupCreatorProductAsAdmin(
        session.shop,
        session.id || null,
        creatorProductId,
        intent === "archive" ? "ARCHIVE" : "DELETE",
        client,
      );
      return {
        ok: true,
        message: result.hardDeleted
          ? "Dependency-free legacy record deleted through the existing cleanup service."
          : "Legacy record archived; historical orders and financial records were preserved.",
      };
    }
    throw new DomainError(
      "INVALID_REMEDIATION_ACTION",
      "Choose a valid remediation action.",
      400,
    );
  } catch (error) {
    if (error instanceof DomainError) {
      return { ok: false, message: error.message, code: error.code };
    }
    return {
      ok: false,
      message:
        "The repair could not be completed. No historical financial records were changed.",
    };
  }
}

function CompatibilityBadge({ status }: { status: string }) {
  const tone =
    status === "COMPATIBLE" ? "ok" : status.toLowerCase().replaceAll("_", "-");
  return (
    <span
      className={`legacy-compatibility-badge legacy-compatibility-badge--${tone}`}
    >
      {status.replaceAll("_", " ")}
    </span>
  );
}

function RepairPanel({
  detail,
}: {
  detail: NonNullable<
    ReturnType<typeof useLoaderData<typeof loader>>["detail"]
  >;
}) {
  const { t } = useLocalization();
  const [color, setColor] = useState(detail.currentSetup.fixedColor || "");
  const [method, setMethod] = useState(
    detail.currentSetup.productionMethod || "",
  );
  const [placements, setPlacements] = useState(
    String(detail.currentSetup.placementCount || ""),
  );
  const [mapping, setMapping] = useState(
    detail.product.publishedShopifyProductId || "",
  );
  const selectedCandidate = detail.candidates.find(
    (candidate) => candidate.id === mapping,
  );
  const selectedPublishedProduct =
    mapping === detail.product.publishedShopifyProductId
      ? detail.publishedProduct
      : selectedCandidate;
  const variants =
    selectedPublishedProduct?.variants || detail.baseProduct?.variants || [];
  const remaining = variants.filter(
    (variant) =>
      color && variantColor(variant)?.toLowerCase() === color.toLowerCase(),
  );
  const removed = variants.filter((variant) => !remaining.includes(variant));

  return (
    <section className="creator-admin-panel legacy-review-panel">
      <div className="creator-section-heading">
        <div>
          <span className="creator-admin-eyebrow">
            {t(
              "admin.generated.creator_products_compatibility.individual_review_402783b",
            )}
          </span>
          <h2>{detail.product.title}</h2>
          <p>{detail.product.id}</p>
        </div>
        <CompatibilityBadge status={detail.compatibility.status} />
      </div>

      <div className="legacy-review-grid">
        <article>
          <h3>
            {t(
              "admin.generated.creator_products_compatibility.creator_product_1116074",
            )}
          </h3>
          <dl>
            <dt>
              {t(
                "admin.generated.creator_products_compatibility.creator_817b79b",
              )}
            </dt>
            <dd>
              {detail.product.creator.displayName} · @
              {detail.product.creator.handle}
            </dd>
            <dt>
              {t(
                "admin.generated.creator_products_compatibility.status_bae7d5b",
              )}
            </dt>
            <dd>{detail.product.status}</dd>
            <dt>
              {t(
                "admin.generated.creator_products_compatibility.created_accf40c",
              )}
            </dt>
            <dd>{formatDate(detail.product.createdAt)}</dd>
          </dl>
        </article>
        <article>
          <h3>
            {t(
              "admin.generated.creator_products_compatibility.base_product_118cbab",
            )}
          </h3>
          <dl>
            <dt>
              {t(
                "admin.generated.creator_products_compatibility.product_dd3b86d",
              )}
            </dt>
            <dd>{detail.product.shopifyProductId}</dd>
            <dt>
              {t(
                "admin.generated.creator_products_compatibility.colors_88d5e4c",
              )}
            </dt>
            <dd>
              {detail.availableColors.join(", ") || "No color options found"}
            </dd>
            <dt>
              {t(
                "admin.generated.creator_products_compatibility.available_variants_0436c80",
              )}
            </dt>
            <dd>
              {detail.baseProduct?.variants
                .map((variant) => variant.title)
                .join(", ") || "None found"}
            </dd>
          </dl>
        </article>
        <article>
          <h3>
            {t(
              "admin.generated.creator_products_compatibility.published_shopify_product_d0a61d1",
            )}
          </h3>
          <dl>
            <dt>
              {t(
                "admin.generated.creator_products_compatibility.mapping_def2eba",
              )}
            </dt>
            <dd>{detail.product.publishedShopifyProductId || "Missing"}</dd>
            <dt>
              {t(
                "admin.generated.creator_products_compatibility.shopify_status_321e2ab",
              )}
            </dt>
            <dd>{detail.publishedProduct?.status || "Not found"}</dd>
            <dt>
              {t(
                "admin.generated.creator_products_compatibility.variants_1bc3d36",
              )}
            </dt>
            <dd>{detail.publishedProduct?.variants.length || 0}</dd>
            <dt>
              {t(
                "admin.generated.creator_products_compatibility.origin_mode_type_68a6fdd",
              )}
            </dt>
            <dd>
              {detail.publishedProduct
                ? `${detail.publishedProduct.productOrigin || "missing"} / ${detail.publishedProduct.designMode || "missing"} / ${detail.publishedProduct.productType || "missing"}`
                : "Not found"}
            </dd>
            <dt>
              {t(
                "admin.generated.creator_products_compatibility.creatorproduct_marker_abb3922",
              )}
            </dt>
            <dd>{detail.publishedProduct?.creatorProductId || "Missing"}</dd>
            <dt>
              {t(
                "admin.generated.creator_products_compatibility.fixed_configuration_ba2746a",
              )}
            </dt>
            <dd>
              {detail.publishedProduct
                ? `${detail.publishedProduct.fixedColor || "missing"} / ${detail.publishedProduct.productionMethod || "missing"} / ${detail.publishedProduct.designedPlacementCount || "missing"} placement(s)`
                : "Not found"}
            </dd>
          </dl>
        </article>
        <article>
          <h3>
            {t(
              "admin.generated.creator_products_compatibility.current_saved_configuration_ad1d9f0",
            )}
          </h3>
          <dl>
            <dt>
              {t(
                "admin.generated.creator_products_compatibility.fixed_color_a4eadf8",
              )}
            </dt>
            <dd>{detail.currentSetup.fixedColor || "Missing"}</dd>
            <dt>
              {t(
                "admin.generated.creator_products_compatibility.production_method_27521a5",
              )}
            </dt>
            <dd>{detail.currentSetup.productionMethod || "Missing"}</dd>
            <dt>
              {t(
                "admin.generated.creator_products_compatibility.placement_count_942c47f",
              )}
            </dt>
            <dd>{detail.currentSetup.placementCount || "Missing"}</dd>
            <dt>
              {t(
                "admin.generated.creator_products_compatibility.pitchprint_project_882a25d",
              )}
            </dt>
            <dd>{detail.product.pitchprintProjectId || "Missing"}</dd>
            <dt>
              {t(
                "admin.generated.creator_products_compatibility.pitchprint_design_913b32c",
              )}
            </dt>
            <dd>{detail.product.pitchprintDesignId || "Missing"}</dd>
            <dt>
              {t(
                "admin.generated.creator_products_compatibility.canonical_contract_5c73a61",
              )}
            </dt>
            <dd>
              {detail.publishedProduct?.creatorCartValidation
                ? JSON.stringify(detail.publishedProduct.creatorCartValidation)
                : "Missing"}
            </dd>
          </dl>
        </article>
        <article>
          <h3>
            {t(
              "admin.generated.creator_products_compatibility.dependencies_0562f32",
            )}
          </h3>
          <dl>
            <dt>
              {t(
                "admin.generated.creator_products_compatibility.orders_items_bf43562",
              )}
            </dt>
            <dd>
              {detail.dependencies.orders} /{" "}
              {detail.dependencies.creatorOrderItems}
            </dd>
            <dt>
              {t(
                "admin.generated.creator_products_compatibility.sales_earnings_7114c52",
              )}
            </dt>
            <dd>
              {detail.dependencies.sales} / {detail.dependencies.earnings}
            </dd>
            <dt>
              {t(
                "admin.generated.creator_products_compatibility.payouts_allocations_eff960c",
              )}
            </dt>
            <dd>
              {detail.dependencies.payouts} /{" "}
              {detail.dependencies.payoutAllocations}
            </dd>
          </dl>
        </article>
      </div>

      <div className="creator-admin-warning">
        {t(
          "admin.generated.creator_products_compatibility.legacy_product_configuration_was_not_stored_when_this__75dbb19",
        )}
      </div>
      <div className="legacy-history-note">
        {t(
          "admin.generated.creator_products_compatibility.historical_orders_and_financial_records_will_not_be_ch_21d8f68",
        )}
      </div>

      <Form method="post" className="legacy-repair-form">
        <input type="hidden" name="intent" value="repair" />
        <input
          type="hidden"
          name="creatorProductId"
          value={detail.product.id}
        />
        <div className="legacy-form-grid">
          <label>
            <span>
              {t(
                "admin.generated.creator_products_compatibility.fixed_color_a4eadf8",
              )}
            </span>
            <select
              name="fixedColor"
              value={color}
              onChange={(event) => setColor(event.currentTarget.value)}
              required
            >
              <option value="">
                {t(
                  "admin.generated.creator_products_compatibility.choose_a_base_product_color_ba82cf0",
                )}
              </option>
              {detail.availableColors.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>
              {t(
                "admin.generated.creator_products_compatibility.printing_method_d528477",
              )}
            </span>
            <select
              name="productionMethod"
              value={method}
              onChange={(event) => setMethod(event.currentTarget.value)}
              required
            >
              <option value="">
                {t(
                  "admin.generated.creator_products_compatibility.choose_a_method_4616ce6",
                )}
              </option>
              {detail.enabledMethods.map((value) => (
                <option key={value} value={value}>
                  {displayMethod(value)}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>
              {t(
                "admin.generated.creator_products_compatibility.placement_count_942c47f",
              )}
            </span>
            <input
              name="placementCount"
              type="number"
              min="1"
              max="20"
              step="1"
              value={placements}
              onChange={(event) => setPlacements(event.currentTarget.value)}
              required
            />
          </label>
          <label>
            <span>
              {t(
                "admin.generated.creator_products_compatibility.existing_creator_shopify_product_gid_56585c1",
              )}
            </span>
            <input
              name="mappingProductId"
              list="legacy-product-candidates"
              value={mapping}
              onChange={(event) => setMapping(event.currentTarget.value)}
              placeholder={t(
                "admin.generated.creator_products_compatibility.gid_shopify_product_f94beef",
              )}
            />
            <datalist id="legacy-product-candidates">
              {detail.candidates.map((candidate) => (
                <option key={candidate.id} value={candidate.id}>
                  {candidate.title}
                </option>
              ))}
            </datalist>
          </label>
        </div>

        <div className="legacy-preview-grid">
          <article>
            <h3>
              {t(
                "admin.generated.creator_products_compatibility.current_4fc0e2b",
              )}
            </h3>
            <p>
              {t(
                "admin.generated.creator_products_compatibility.color_511a000",
              )}
              {detail.currentSetup.fixedColor || "Missing"}
            </p>
            <p>
              {t(
                "admin.generated.creator_products_compatibility.method_cc25c74",
              )}
              {detail.currentSetup.productionMethod || "Missing"}
            </p>
            <p>
              {t(
                "admin.generated.creator_products_compatibility.placement_count_4f7b56a",
              )}
              {detail.currentSetup.placementCount || "Missing"}
            </p>
          </article>
          <article>
            <h3>
              {t(
                "admin.generated.creator_products_compatibility.after_repair_23f83e8",
              )}
            </h3>
            <p>
              {t(
                "admin.generated.creator_products_compatibility.color_511a000",
              )}
              {color || "Choose a color"}
            </p>
            <p>
              {t(
                "admin.generated.creator_products_compatibility.method_cc25c74",
              )}
              {method ? displayMethod(method) : "Choose a method"}
            </p>
            <p>
              {t(
                "admin.generated.creator_products_compatibility.placement_count_4f7b56a",
              )}
              {placements || "Enter a count"}
            </p>
            <p>
              {t(
                "admin.generated.creator_products_compatibility.shopify_product_5a236bd",
              )}
              {mapping || "No mapping selected"}
            </p>
          </article>
          <article>
            <h3>
              {t(
                "admin.generated.creator_products_compatibility.variants_to_remain_3be4493",
              )}
            </h3>
            <p>
              {remaining.map((variant) => variant.title).join(", ") ||
                "Choose a color to preview"}
            </p>
          </article>
          <article>
            <h3>
              {t(
                "admin.generated.creator_products_compatibility.variants_to_remove_10e4b0b",
              )}
            </h3>
            <p>
              {removed.map((variant) => variant.title).join(", ") || "None"}
            </p>
          </article>
        </div>

        {mapping && mapping !== detail.product.publishedShopifyProductId ? (
          <label className="legacy-confirm-row">
            <input type="checkbox" name="confirmMapping" required />
            <span>
              {t(
                "admin.generated.creator_products_compatibility.confirm_shopify_product_mapping_bc472ec",
              )}
            </span>
          </label>
        ) : null}
        {!mapping ? (
          <label className="legacy-confirm-row">
            <input type="checkbox" name="republish" />
            <span>
              {t(
                "admin.generated.creator_products_compatibility.no_published_shopify_product_found_republish_through_t_de73f4c",
              )}
            </span>
          </label>
        ) : null}
        <label className="legacy-confirm-row">
          <input type="checkbox" name="confirmApply" required />
          <span>
            {t(
              "admin.generated.creator_products_compatibility.apply_repair_using_the_reviewed_values_above_fb22182",
            )}
          </span>
        </label>
        <SubmitButton confirmMessage="Apply this legacy repair? Historical orders and financial records will not be changed.">
          {t(
            "admin.generated.creator_products_compatibility.apply_repair_4e341d0",
          )}
        </SubmitButton>
      </Form>

      <div className="legacy-candidate-list">
        <h3>
          {t(
            "admin.generated.creator_products_compatibility.matching_shopify_candidates_b9a9495",
          )}
        </h3>
        {detail.candidates.length ? (
          detail.candidates.map((candidate) => (
            <p key={candidate.id}>
              <strong>{candidate.title}</strong> · {candidate.id}
              {t(
                "admin.generated.creator_products_compatibility.creator_product_id_dc1ec3b",
              )}
              {candidate.creatorProductId || "missing"}
              {t(
                "admin.generated.creator_products_compatibility.creator_id_3eabda6",
              )}
              {candidate.creatorId || "missing"} ·{" "}
              {candidate.productOrigin || "missing origin"} /{" "}
              {candidate.designMode || "missing mode"} /{" "}
              {candidate.productType || "missing type"}
            </p>
          ))
        ) : (
          <p>
            {t(
              "admin.generated.creator_products_compatibility.no_deterministic_canonical_candidate_was_found_045556c",
            )}
          </p>
        )}
      </div>

      <Form method="post" className="legacy-cleanup-actions">
        <input
          type="hidden"
          name="creatorProductId"
          value={detail.product.id}
        />
        <p>
          {t(
            "admin.generated.creator_products_compatibility.if_the_merchant_confirms_this_is_stale_test_data_use_t_ef9ffd1",
          )}
        </p>
        <SubmitButton
          name="intent"
          value="archive"
          confirmMessage="Archive this legacy record? Historical records will be preserved."
        >
          {t(
            "admin.generated.creator_products_compatibility.archive_stale_test_record_8849aaf",
          )}
        </SubmitButton>
        <SubmitButton
          name="intent"
          value="delete"
          confirmMessage="Delete only if the existing dependency checks confirm this record is dependency-free?"
        >
          {t(
            "admin.generated.creator_products_compatibility.delete_if_safe_bbbc6d4",
          )}
        </SubmitButton>
      </Form>
    </section>
  );
}

export default function CreatorProductCompatibilityAdmin() {
  const { t, text } = useLocalization();
  const { overview, detail } = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();
  return (
    <s-page
      heading={t(
        "admin.generated.creator_products_compatibility.creator_product_compatibility_70712a6",
      )}
    >
      <AdminStyles />
      <div className="creator-admin-page legacy-remediation-page">
        <header className="creator-admin-header">
          <div>
            <span className="creator-admin-eyebrow">
              {t(
                "admin.generated.creator_products_compatibility.creator_products_compatibility_legacy_repair_b173b3e",
              )}
            </span>
            <h1>
              {t(
                "admin.generated.creator_products_compatibility.creator_product_compatibility_70712a6",
              )}
            </h1>
            <p>
              {t(
                "admin.generated.creator_products_compatibility.review_and_repair_legacy_creatorproducts_individually__6a83545",
              )}
            </p>
          </div>
          <div className="creator-admin-sync-actions">
            <Link
              className="creator-action-link"
              to="/app/creator-products/compatibility"
            >
              {t(
                "admin.generated.creator_products_compatibility.run_compatibility_audit_388cd7e",
              )}
            </Link>
            <a
              className="creator-action-link"
              href="/app/creator-products/compatibility?export=json"
            >
              {t(
                "admin.generated.creator_products_compatibility.export_compatibility_report_ee10ccd",
              )}
            </a>
            <Link className="creator-action-link" to="/app/creator-products">
              {t(
                "admin.generated.creator_products_compatibility.back_to_creator_products_a16c2b0",
              )}
            </Link>
          </div>
        </header>

        {actionData?.message ? (
          <div
            className={
              actionData.ok ? "creator-admin-message" : "creator-admin-warning"
            }
          >
            {text(actionData.message)}
          </div>
        ) : null}

        <section className="creator-admin-stats">
          <article>
            <span className="creator-icon creator-icon--approved" />
            <p>
              {t(
                "admin.generated.creator_products_compatibility.compatible_65013ef",
              )}
            </p>
            <strong>{overview.summary.compatible}</strong>
            <small>
              {t(
                "admin.generated.creator_products_compatibility.ready_products_c7db819",
              )}
            </small>
          </article>
          <article>
            <span className="creator-icon creator-icon--pending" />
            <p>
              {t(
                "admin.generated.creator_products_compatibility.needs_repair_9c781b6",
              )}
            </p>
            <strong>{overview.summary.needsRepair}</strong>
            <small>
              {t(
                "admin.generated.creator_products_compatibility.mapped_but_incompatible_e1d3b4a",
              )}
            </small>
          </article>
          <article>
            <span className="creator-icon creator-icon--applications" />
            <p>
              {t(
                "admin.generated.creator_products_compatibility.missing_mapping_535f2db",
              )}
            </p>
            <strong>{overview.summary.missingMapping}</strong>
            <small>
              {t(
                "admin.generated.creator_products_compatibility.no_published_product_mapping_7697acc",
              )}
            </small>
          </article>
          <article>
            <span className="creator-icon creator-icon--review" />
            <p>
              {t(
                "admin.generated.creator_products_compatibility.manual_review_3fade1a",
              )}
            </p>
            <strong>{overview.summary.manualReview}</strong>
            <small>
              {t(
                "admin.generated.creator_products_compatibility.never_repaired_blindly_386453d",
              )}
            </small>
          </article>
        </section>

        <div
          className={
            overview.summary.ready
              ? "creator-admin-message"
              : "creator-admin-warning"
          }
        >
          {overview.summary.ready ? (
            <>
              {t(
                "admin.generated.creator_products_compatibility.checkout_validation_ready_shopify_admin_settings_check_ea80649",
              )}
            </>
          ) : (
            <>
              {t(
                "admin.generated.creator_products_compatibility.checkout_validation_remains_blocked_until_needs_repair_3bac3c7",
              )}
            </>
          )}
        </div>

        <section className="creator-admin-panel">
          <div className="creator-section-heading">
            <div>
              <h2>
                {t(
                  "admin.generated.creator_products_compatibility.published_legacy_records_492d8ac",
                )}
              </h2>
              <p>
                {t(
                  "admin.generated.creator_products_compatibility.repairs_are_available_only_through_individual_review_a_b7d196f",
                )}
              </p>
            </div>
          </div>
          <div className="creator-table-wrap">
            <table className="creator-table legacy-compatibility-table">
              <thead>
                <tr>
                  <th>
                    {t(
                      "admin.generated.creator_products_compatibility.creatorproduct_310f6bf",
                    )}
                  </th>
                  <th>
                    {t(
                      "admin.generated.creator_products_compatibility.creator_817b79b",
                    )}
                  </th>
                  <th>
                    {t(
                      "admin.generated.creator_products_compatibility.base_product_118cbab",
                    )}
                  </th>
                  <th>
                    {t(
                      "admin.generated.creator_products_compatibility.published_product_5e8cf7d",
                    )}
                  </th>
                  <th>
                    {t(
                      "admin.generated.creator_products_compatibility.saved_setup_f7bfcce",
                    )}
                  </th>
                  <th>
                    {t(
                      "admin.generated.creator_products_compatibility.history_90ccd64",
                    )}
                  </th>
                  <th>
                    {t(
                      "admin.generated.creator_products_compatibility.compatibility_5d60c7d",
                    )}
                  </th>
                  <th>
                    {t(
                      "admin.generated.creator_products_compatibility.action_97c89a4",
                    )}
                  </th>
                </tr>
              </thead>
              <tbody>
                {overview.records.map((record) => (
                  <tr key={record.id}>
                    <td data-label={t("admin.generated.creator_products_compatibility.creatorproduct_310f6bf")}>
                      <strong>{record.title}</strong>
                      <small>{record.id}</small>
                      <small>{record.status}</small>
                    </td>
                    <td data-column="Creator" data-label={t("admin.generated.creator_products_compatibility.creator_817b79b")}>
                      {record.creator.displayName}
                      <small>@{record.creator.handle}</small>
                    </td>
                    <td data-label={t("admin.generated.creator_products_compatibility.base_product_118cbab")}>
                      {record.baseProductTitle}
                      <small>{record.baseProductId}</small>
                    </td>
                    <td data-label={t("admin.generated.creator_products_compatibility.published_product_5e8cf7d")}>
                      {record.publishedShopifyProductId || "Missing"}
                    </td>
                    <td data-label={t("admin.generated.creator_products_compatibility.saved_setup_f7bfcce")}>
                      {t(
                        "admin.generated.creator_products_compatibility.color_511a000",
                      )}
                      {record.setup.fixedColor || "Missing"}
                      <br />
                      {t(
                        "admin.generated.creator_products_compatibility.method_cc25c74",
                      )}
                      {record.setup.productionMethod || "Missing"}
                      <br />
                      {t(
                        "admin.generated.creator_products_compatibility.placements_2e9139c",
                      )}
                      {record.setup.placementCount || "Missing"}
                    </td>
                    <td data-label={t("admin.generated.creator_products_compatibility.history_90ccd64")}>
                      {record.hasFinancialHistory
                        ? `Protected · ${record.orderCount} orders · ${record.saleCount} sales`
                        : "No order/sale history"}
                    </td>
                    <td data-label={t("admin.generated.creator_products_compatibility.compatibility_5d60c7d")}>
                      <CompatibilityBadge
                        status={record.compatibility.status}
                      />
                      <small>
                        {record.compatibility.missingFields.join(", ") ||
                          "No missing fields"}
                      </small>
                    </td>
                    <td data-label={t("admin.generated.creator_products_compatibility.action_97c89a4")}>
                      <Link
                        className="creator-action-link"
                        to={`/app/creator-products/compatibility?productId=${encodeURIComponent(record.id)}`}
                      >
                        {t(
                          "admin.generated.creator_products_compatibility.review_e29a79f",
                        )}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {detail ? (
          <RepairPanel key={detail.product.id} detail={detail} />
        ) : null}
      </div>
    </s-page>
  );
}

export function ErrorBoundary() {
  const { t } = useLocalization();
  return (
    <SafeAdminError
      heading={t(
        "admin.generated.creator_products_compatibility.creator_product_compatibility_70712a6",
      )}
    />
  );
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
