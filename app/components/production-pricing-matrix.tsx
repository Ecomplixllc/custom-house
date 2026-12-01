import { useEffect, useMemo, useState } from "react";
import { Form, useNavigation } from "react-router";
import { useLocalization } from "../localization";
import {
  productionPricingMatrixColumns,
  productionPricingMatrixRows,
  type ProductionPricingMatrixCell,
  type ProductionPricingMatrixProduct,
} from "../services/production-pricing-admin";
import type {
  ProductProductionConfiguration,
  ProductionMethodDefinition,
} from "../services/production-method-pricing.server";

type MatrixActionData =
  | {
      ok: boolean;
      intent: string;
      message: string;
      details: string[];
    }
  | undefined;

type Props = {
  products: ProductionPricingMatrixProduct[];
  configurationByProduct: Record<string, ProductProductionConfiguration>;
  methodDefinitions: ProductionMethodDefinition[];
  actionData: MatrixActionData;
};

function suggestedMethodCode(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function MatrixCell({
  cell,
  fieldName,
  currency,
  frozen,
  onDirty,
}: {
  cell: ProductionPricingMatrixCell;
  fieldName: string;
  currency: string;
  frozen: boolean;
  onDirty: () => void;
}) {
  const { t } = useLocalization();
  const [enabled, setEnabled] = useState(cell.enabled);
  const [price, setPrice] = useState(cell.surcharge);

  useEffect(() => {
    setEnabled(cell.enabled);
    setPrice(cell.surcharge);
  }, [cell.enabled, cell.surcharge]);

  return (
    <>
      <td className="production-pricing-cell production-pricing-cell--enabled">
        <label className="production-pricing-cell-toggle">
          <input
            type="checkbox"
            name={`${fieldName}.enabled`}
            checked={enabled}
            disabled={frozen}
            onChange={(event) => {
              setEnabled(event.currentTarget.checked);
              onDirty();
            }}
          />
          <span>
            {enabled ? t("admin.common.enabled") : t("admin.common.disabled")}
          </span>
        </label>
      </td>
      <td className="production-pricing-cell production-pricing-cell--price">
        <label className="production-pricing-cell-price">
          <span className="sr-only">
            {cell.groupLabel} {cell.label}
            {t("admin.generated.production_pricing_matrix.price_2097c33")}
          </span>
          <input
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            name={`${fieldName}.surcharge`}
            value={price}
            disabled={frozen || !enabled}
            onChange={(event) => {
              setPrice(event.currentTarget.value);
              onDirty();
            }}
            aria-label={t("admin.accessibility.priceInCurrency", {
              group: cell.groupLabel,
              label: cell.label,
              currency,
            })}
          />
          {!enabled ? (
            <input
              type="hidden"
              name={`${fieldName}.surcharge`}
              value={price}
            />
          ) : null}
          <small>{currency}</small>
        </label>
      </td>
    </>
  );
}

export function ProductionPricingMatrix({
  products,
  configurationByProduct,
  methodDefinitions,
  actionData,
}: Props) {
  const { t, text } = useLocalization();
  const navigation = useNavigation();
  const [dirty, setDirty] = useState(false);
  const [showMethodDialog, setShowMethodDialog] = useState(false);
  const [methodName, setMethodName] = useState("");
  const [methodCode, setMethodCode] = useState("");
  const [methodCodeEdited, setMethodCodeEdited] = useState(false);
  const columns = useMemo(
    () => productionPricingMatrixColumns(methodDefinitions),
    [methodDefinitions],
  );
  const rows = useMemo(
    () =>
      productionPricingMatrixRows(products, configurationByProduct, columns),
    [products, configurationByProduct, columns],
  );
  const columnGroups = useMemo(() => {
    const groups: Array<{ label: string; count: number }> = [];
    for (const column of columns) {
      const previous = groups.at(-1);
      if (previous?.label === column.groupLabel) previous.count += 1;
      else groups.push({ label: column.groupLabel, count: 1 });
    }
    return groups;
  }, [columns]);
  const saving = navigation.state !== "idle";

  useEffect(() => {
    if (
      actionData?.ok &&
      actionData.intent === "save-production-pricing-batch"
    ) {
      setDirty(false);
    }
    if (actionData?.ok && actionData.intent === "add-production-method") {
      setShowMethodDialog(false);
      setMethodName("");
      setMethodCode("");
      setMethodCodeEdited(false);
    }
  }, [actionData]);

  return (
    <>
      <section className="settings-card production-pricing-shell">
        <div className="production-pricing-toolbar">
          <div>
            <h2>
              {t(
                "admin.generated.production_pricing_matrix.product_production_methods_de4a7a3",
              )}
            </h2>
            <p>
              {t(
                "admin.generated.production_pricing_matrix.enable_methods_and_set_the_surcharge_used_by_both_publ_ee688ac",
              )}
            </p>
          </div>
          <div className="production-pricing-toolbar-actions">
            {dirty ? (
              <span className="production-pricing-unsaved">
                {t(
                  "admin.generated.production_pricing_matrix.unsaved_changes_2926726",
                )}
              </span>
            ) : null}
            <button
              type="button"
              className="settings-secondary-button"
              onClick={() => setShowMethodDialog(true)}
            >
              {t(
                "admin.generated.production_pricing_matrix.add_method_0eed5f9",
              )}
            </button>
          </div>
        </div>

        {actionData ? (
          <s-banner tone={actionData.ok ? "success" : "critical"}>
            <strong>{text(actionData.message)}</strong>
            {actionData.details.length ? (
              <span> {actionData.details.join(" · ")}</span>
            ) : null}
          </s-banner>
        ) : null}

        <Form method="post" className="production-pricing-matrix-form">
          <input
            type="hidden"
            name="intent"
            value="save-production-pricing-batch"
          />
          <input type="hidden" name="productCount" value={rows.length} />
          <div
            className="production-pricing-matrix-scroll"
            role="region"
            aria-label={t(
              "admin.generated.production_pricing_matrix.product_production_pricing_matrix_17606d1",
            )}
          >
            <table className="production-pricing-matrix">
              <thead>
                <tr>
                  <th
                    className="production-pricing-product-cell"
                    rowSpan={2}
                    scope="col"
                  >
                    {t(
                      "admin.generated.production_pricing_matrix.product_dd3b86d",
                    )}
                  </th>
                  {columnGroups.map((group) => (
                    <th
                      key={group.label}
                      colSpan={group.count * 2}
                      scope="colgroup"
                    >
                      {group.label}
                    </th>
                  ))}
                </tr>
                <tr>
                  {columns.flatMap((column) => [
                    <th key={`${column.key}.enabled`} scope="col">
                      {column.label}
                    </th>,
                    <th key={`${column.key}.price`} scope="col">
                      {t(
                        "admin.generated.production_pricing_matrix.price_3e8248e",
                      )}
                    </th>,
                  ])}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, productIndex) => (
                  <tr key={row.id}>
                    <th className="production-pricing-product-cell" scope="row">
                      <strong>{row.title}</strong>
                      <span>
                        {row.basePrice} {row.currency}
                      </span>
                      {row.handle ? <small>{row.handle}</small> : null}
                      <input
                        type="hidden"
                        name={`products.${productIndex}.id`}
                        value={row.id}
                      />
                      <input
                        type="hidden"
                        name={`products.${productIndex}.currency`}
                        value={row.currency}
                      />
                    </th>
                    {row.cells.map((cell) => (
                      <MatrixCell
                        key={cell.key}
                        cell={cell}
                        currency={row.currency}
                        frozen={saving}
                        fieldName={`products.${productIndex}.method.${cell.methodId}${cell.tier ? `.${cell.tier}` : ""}`}
                        onDirty={() => setDirty(true)}
                      />
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="production-pricing-save-row">
            <button
              type="submit"
              className="settings-primary-button"
              disabled={!dirty || saving}
              aria-busy={saving}
            >
              {t(
                "admin.generated.production_pricing_matrix.save_changes_fa2984b",
              )}
            </button>
          </div>
        </Form>
      </section>

      {showMethodDialog ? (
        <div
          className="production-method-modal"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget)
              setShowMethodDialog(false);
          }}
        >
          <div
            className="production-method-modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-method-title"
          >
            <div className="production-method-modal-heading">
              <div>
                <h2 id="add-method-title">
                  {t(
                    "admin.generated.production_pricing_matrix.add_production_method_fc2901f",
                  )}
                </h2>
                <p>
                  {t(
                    "admin.generated.production_pricing_matrix.the_new_method_will_be_available_for_every_product_and_2bbb305",
                  )}
                </p>
              </div>
              <button
                type="button"
                aria-label={t(
                  "admin.generated.production_pricing_matrix.close_bbfa773",
                )}
                onClick={() => setShowMethodDialog(false)}
              >
                ×
              </button>
            </div>
            <Form method="post" className="production-method-modal-form">
              <input
                type="hidden"
                name="intent"
                value="add-production-method"
              />
              <label>
                <span>
                  {t(
                    "admin.generated.production_pricing_matrix.method_name_3b1389e",
                  )}
                </span>
                <input
                  required
                  minLength={2}
                  maxLength={80}
                  name="methodName"
                  value={methodName}
                  onChange={(event) => {
                    const value = event.currentTarget.value;
                    setMethodName(value);
                    if (!methodCodeEdited)
                      setMethodCode(suggestedMethodCode(value));
                  }}
                />
              </label>
              <label>
                <span>
                  {t(
                    "admin.generated.production_pricing_matrix.stable_code_cf74ec1",
                  )}
                </span>
                <input
                  required
                  name="methodCode"
                  pattern="[A-Z0-9_]+"
                  value={methodCode}
                  onChange={(event) => {
                    setMethodCodeEdited(true);
                    setMethodCode(
                      suggestedMethodCode(event.currentTarget.value),
                    );
                  }}
                />
                <small>
                  {t(
                    "admin.generated.production_pricing_matrix.used_internally_and_cannot_duplicate_a_built_in_or_exi_c5fa426",
                  )}
                </small>
              </label>
              <label>
                <span>
                  {t(
                    "admin.generated.production_pricing_matrix.pricing_behavior_7843cd1",
                  )}
                </span>
                <select name="pricingBehavior" defaultValue="SINGLE">
                  <option value="SINGLE">
                    {t(
                      "admin.generated.production_pricing_matrix.single_price_72bfafa",
                    )}
                  </option>
                </select>
              </label>
              <div className="production-method-dimensions">
                <label>
                  <span>
                    {t(
                      "admin.generated.production_pricing_matrix.max_width_cm_optional_ffb6fcf",
                    )}
                  </span>
                  <input
                    type="number"
                    min="0.01"
                    max="1000"
                    step="0.01"
                    name="maxWidthCm"
                  />
                </label>
                <label>
                  <span>
                    {t(
                      "admin.generated.production_pricing_matrix.max_height_cm_optional_cb79759",
                    )}
                  </span>
                  <input
                    type="number"
                    min="0.01"
                    max="1000"
                    step="0.01"
                    name="maxHeightCm"
                  />
                </label>
              </div>
              <div className="production-method-modal-actions">
                <button
                  type="button"
                  className="settings-secondary-button"
                  onClick={() => setShowMethodDialog(false)}
                >
                  {t(
                    "admin.generated.production_pricing_matrix.cancel_77dfd21",
                  )}
                </button>
                <button
                  type="submit"
                  className="settings-primary-button"
                  disabled={saving}
                >
                  {t(
                    "admin.generated.production_pricing_matrix.add_method_7db8843",
                  )}
                </button>
              </div>
            </Form>
          </div>
        </div>
      ) : null}
    </>
  );
}
