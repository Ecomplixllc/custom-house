import type { HeadersFunction, LoaderFunctionArgs } from "react-router";
import { Outlet, useLoaderData, useRouteError } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { AppProvider } from "@shopify/shopify-app-react-router/react";

import { authenticate } from "../shopify.server";
import { useLocalization } from "../localization";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  await authenticate.admin(request);

  // eslint-disable-next-line no-undef
  return { apiKey: process.env.SHOPIFY_API_KEY || "" };
};

export default function App() {
  const { apiKey } = useLoaderData<typeof loader>();
  const { locale, t } = useLocalization();
  const localizedHref = (path: string) => `${path}?locale=${locale}`;

  return (
    <AppProvider embedded apiKey={apiKey}>
      <s-app-nav>
        <s-link href={localizedHref("/app")}>{t("admin.nav.dashboard")}</s-link>
        <s-link href={localizedHref("/app/creators")}>{t("admin.nav.creators")}</s-link>
        <s-link href={localizedHref("/app/creator-content")}>{t("admin.nav.creatorContent")}</s-link>
        <s-link href={localizedHref("/app/referrals")}>{t("admin.nav.referrals")}</s-link>
        <s-link href={localizedHref("/app/products")}>{t("admin.nav.products")}</s-link>
        <s-link href={localizedHref("/app/creator-products")}>{t("admin.nav.creatorProducts")}</s-link>
        <s-link href={localizedHref("/app/creator-products/compatibility")}>
          {t("admin.nav.compatibility")}
        </s-link>
        <s-link href={localizedHref("/app/creator-orders")}>{t("admin.nav.creatorOrders")}</s-link>
        <s-link href={localizedHref("/app/payouts")}>{t("admin.nav.payouts")}</s-link>
        <s-link href={localizedHref("/app/settings")}>{t("admin.nav.settings")}</s-link>
      </s-app-nav>
      <Outlet />
    </AppProvider>
  );
}

// Shopify needs React Router to catch some thrown responses, so that their headers are included in the response.
export function ErrorBoundary() {
  return boundary.error(useRouteError());
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs);
};
