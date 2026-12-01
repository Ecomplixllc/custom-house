import { AppProvider } from "@shopify/shopify-app-react-router/react";
import { useState } from "react";
import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";
import { Form, useActionData, useLoaderData } from "react-router";

import { login } from "../../shopify.server";
import { useLocalization } from "../../localization";
import { loginErrorMessage } from "./error.server";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const errors = loginErrorMessage(await login(request));

  return { errors };
};

export const action = async ({ request }: ActionFunctionArgs) => {
  const errors = loginErrorMessage(await login(request));

  return {
    errors,
  };
};

export default function Auth() {
  const { t, text } = useLocalization();
  const loaderData = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();
  const [shop, setShop] = useState("");
  const { errors } = actionData || loaderData;

  return (
    <AppProvider embedded={false}>
      <div className="error-shell">
        <div className="error-card">
          <p className="error-code">CUSTOM HOUSE CREATOR</p>
          <s-page>
            <Form method="post">
              <s-section heading={t("auth.connectStore")}>
                <s-text-field
                  name="shop"
                  label={t("auth.shopDomain")}
                  details="example.myshopify.com"
                  value={shop}
                  onChange={(e) => setShop(e.currentTarget.value)}
                  autocomplete="on"
                  error={errors.shop ? text(errors.shop) : undefined}
                ></s-text-field>
                <s-button type="submit">{t("auth.logIn")}</s-button>
              </s-section>
            </Form>
          </s-page>
        </div>
      </div>
    </AppProvider>
  );
}
