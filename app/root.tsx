import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLoaderData,
  useRouteError,
  useRouteLoaderData,
} from "react-router";
import type { LinksFunction, LoaderFunctionArgs } from "react-router";
import adminStylesHref from "./styles/admin.css?url";
import { LocalizationProvider } from "./localization";
import { localeFromRequest, translate } from "./services/localization";

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: adminStylesHref },
];

export const loader = ({ request }: LoaderFunctionArgs) => ({
  locale: localeFromRequest(request),
});

export default function App() {
  const { locale } = useLoaderData<typeof loader>();
  return (
    <html lang={locale}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <link rel="preconnect" href="https://cdn.shopify.com/" />
        <link
          rel="stylesheet"
          href="https://cdn.shopify.com/static/fonts/inter/v4/styles.css"
        />
        <Meta />
        <Links />
      </head>
      <body>
        <LocalizationProvider locale={locale}>
          <Outlet />
        </LocalizationProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  const locale = useRouteLoaderData<typeof loader>("root")?.locale || "sv";
  const status = isRouteErrorResponse(error) ? error.status : 500;
  const keyPrefix =
    status === 404
      ? "error.notFound"
      : status === 401
        ? "error.unauthorized"
        : status === 403
          ? "error.forbidden"
          : "error.generic";
  const title =
    translate(locale, `${keyPrefix}.title` as Parameters<typeof translate>[1]);
  const message = translate(
    locale,
    `${keyPrefix}.message` as Parameters<typeof translate>[1],
  );

  return (
    <html lang={locale}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <title>{title}</title>
        <Links />
      </head>
      <body>
        <main className="error-shell">
          <section className="error-card">
          <p className="error-code">{translate(locale, "error.code", { status })}</p>
          <h1>{title}</h1>
          <p>{message}</p>
          <a href="/">{translate(locale, "error.returnToApp")}</a>
          </section>
        </main>
        <Scripts />
      </body>
    </html>
  );
}
