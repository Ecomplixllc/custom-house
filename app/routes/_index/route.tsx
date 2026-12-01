import type { LoaderFunctionArgs } from "react-router";
import { redirect, Form, useLoaderData } from "react-router";

import { login } from "../../shopify.server";
import { useLocalization } from "../../localization";

import styles from "./styles.module.css";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const url = new URL(request.url);

  if (url.searchParams.get("shop")) {
    throw redirect(`/app?${url.searchParams.toString()}`);
  }

  return { showForm: Boolean(login) };
};

export default function App() {
  const { t } = useLocalization();
  const { showForm } = useLoaderData<typeof loader>();

  return (
    <div className={styles.index}>
      <div className={styles.content}>
        <div className={styles.mark} aria-hidden="true">
          CH
        </div>
        <p className={styles.eyebrow}>CUSTOM HOUSE CREATOR</p>
        <h1 className={styles.heading}>{t("auth.marketplaceManagement")}</h1>
        <p className={styles.text}>{t("auth.workspaceDescription")}</p>
        {showForm && (
          <Form className={styles.form} method="post" action="/auth/login">
            <label className={styles.label}>
              <span>{t("auth.shopDomain")}</span>
              <input className={styles.input} type="text" name="shop" />
              <small>{t("auth.shopExample")}</small>
            </label>
            <button className={styles.button} type="submit">
              {t("auth.logIn")}
            </button>
          </Form>
        )}
        <ul className={styles.list}>
          <li>
            <strong>{t("auth.creatorOperations")}</strong>
            <span>{t("auth.creatorOperationsText")}</span>
          </li>
          <li>
            <strong>{t("auth.shopifyConnected")}</strong>
            <span>{t("auth.shopifyConnectedText")}</span>
          </li>
          <li>
            <strong>{t("auth.productionReady")}</strong>
            <span>{t("auth.productionReadyText")}</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
