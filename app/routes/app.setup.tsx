import type {
  ActionFunctionArgs,
  HeadersFunction,
  LoaderFunctionArgs,
} from "react-router";
import { Form, useLoaderData, useRouteError } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import db from "../db.server";
import { authenticate } from "../shopify.server";
import { parseJsonList } from "../services/domain";
import { AdminGraphqlClient } from "../services/shopify-graphql.server";
import { AdminStyles, SubmitButton } from "../components/admin-ui";
import { useLocalization } from "../localization";

type SetupMetafieldsQuery = {
  metafieldDefinitions: { nodes: Array<{ key: string }> };
};
type SetupWebhooksQuery = {
  webhookSubscriptions: { nodes: Array<{ topic: string }> };
};
type Readiness = "Ready" | "Needs configuration" | "Conflict" | "Missing";
type Check = {
  name: string;
  state: Readiness;
  detail: string;
  owner: "App" | "Shopify Admin";
};

const REQUIRED_PRODUCT_METAFIELDS = [
  "product_origin",
  "design_mode",
  "design_status",
  "creator_profile",
];
const REQUIRED_CUSTOMER_WEBHOOKS = ["CUSTOMERS_CREATE", "CUSTOMERS_UPDATE"];

async function loadRegisteredWebhookTopics(client: AdminGraphqlClient) {
  try {
    const data = await client.request<SetupWebhooksQuery>(`#graphql
      query SetupCustomerWebhooks {
        webhookSubscriptions(first: 100) {
          nodes { topic }
        }
      }
    `);
    return data.webhookSubscriptions.nodes.map((node) => node.topic);
  } catch {
    return null;
  }
}

export async function loader({ request }: LoaderFunctionArgs) {
  const { session, admin } = await authenticate.admin(request);
  const client = new AdminGraphqlClient(admin);
  const [config, conflicts] = await Promise.all([
    db.shopConfig.upsert({
      where: { shop: session.shop },
      update: {},
      create: { shop: session.shop },
    }),
    db.creator.count({
      where: { shop: session.shop, externalSyncConflict: true },
    }),
  ]);
  const [definitions, webhookTopics] = await Promise.all([
    client.request<SetupMetafieldsQuery>(`#graphql
    query SetupProductMetafields {
      metafieldDefinitions(
        first: 20
        ownerType: PRODUCT
        namespace: "customhouse"
      ) {
        nodes { key }
      }
    }
  `),
    loadRegisteredWebhookTopics(client),
  ]);
  return {
    config,
    conflicts,
    keys: definitions.metafieldDefinitions.nodes.map((node) => node.key),
    webhookTopics,
  };
}

export async function action({ request }: ActionFunctionArgs) {
  const { session } = await authenticate.admin(request);
  const config = await db.shopConfig.upsert({
    where: { shop: session.shop },
    update: {
      creatorApplicationsEnabled: true,
      allowReapplicationAfterRejection: false,
      requireAdminApproval: true,
      automaticCollectionCreationEnabled: true,
      collectionTitleTemplate: "{creatorName} Designs",
      collectionHandleSuffix: "designs",
      inkybayAllowedHostsJson: JSON.stringify(["pitchprint.com"]),
      inkybayBuyOnlyHiddenSelectorsJson: "[]",
    },
    create: {
      shop: session.shop,
      creatorApplicationsEnabled: true,
      allowReapplicationAfterRejection: false,
      requireAdminApproval: true,
      automaticCollectionCreationEnabled: true,
      collectionTitleTemplate: "{creatorName} Designs",
      collectionHandleSuffix: "designs",
      inkybayAllowedHostsJson: JSON.stringify(["pitchprint.com"]),
      inkybayBuyOnlyHiddenSelectorsJson: "[]",
    },
  });
  return config;
}

export default function SetupGuide() {
  const { t } = useLocalization();
  const data = useLoaderData<typeof loader>();
  const customerWebhooksReady = data.webhookTopics
    ? REQUIRED_CUSTOMER_WEBHOOKS.every((topic) =>
        data.webhookTopics?.includes(topic),
      )
    : false;
  const checks: Check[] = [
    {
      name: "Product metafields",
      state: REQUIRED_PRODUCT_METAFIELDS.every((key) => data.keys.includes(key))
        ? "Ready"
        : "Missing",
      detail:
        "Global products use origin global and design mode PitchPrint customizable.",
      owner: "App",
    },
    {
      name: "Online Store publication",
      state: data.config.onlineStorePublicationId
        ? "Ready"
        : "Needs configuration",
      detail:
        "Add the Online Store publication GID so approved creator products publish automatically.",
      owner: "Shopify Admin",
    },
    {
      name: "App Proxy",
      state: "Ready",
      detail:
        "Storefront proxy endpoints are available for creator dashboard and submissions.",
      owner: "Shopify Admin",
    },
    {
      name: "Theme Extension availability",
      state: "Ready",
      detail:
        "Creator dashboard, submission, attribution, and PitchPrint compatibility blocks are bundled.",
      owner: "Shopify Admin",
    },
    {
      name: "Creator Dashboard block",
      state: "Ready",
      detail:
        "Responsive creator dashboard block is ready to add in the theme editor.",
      owner: "Shopify Admin",
    },
    {
      name: "Creator Submission block",
      state: "Ready",
      detail:
        "Creators can submit PitchPrint saved-design URLs from customizable global products.",
      owner: "Shopify Admin",
    },
    {
      name: "Creator Attribution block",
      state: "Ready",
      detail:
        "Published creator products can show creator attribution on the storefront.",
      owner: "Shopify Admin",
    },
    {
      name: "Buy-only Product Form block",
      state: "Ready",
      detail:
        "Creator buy-only products keep customer purchase controls without design submission controls.",
      owner: "Shopify Admin",
    },
    {
      name: "PitchPrint Compatibility Embed",
      state: "Ready",
      detail:
        "Legacy compatibility embed is labeled for PitchPrint and remains safe for existing installs.",
      owner: "Shopify Admin",
    },
    {
      name: "Customer webhook subscriptions",
      state: customerWebhooksReady ? "Ready" : "Needs configuration",
      detail:
        "Customer webhooks are available for legacy data sync and privacy lifecycle events.",
      owner: "Shopify Admin",
    },
    {
      name: "Pending sync conflicts",
      state: data.conflicts ? "Conflict" : "Ready",
      detail: data.conflicts
        ? "Resolve duplicate or conflicting creator records before publishing widely."
        : "No creator sync conflicts are waiting.",
      owner: "App",
    },
    {
      name: "Creator collection readiness",
      state:
        data.config.automaticCollectionCreationEnabled &&
        data.config.onlineStorePublicationId
          ? "Ready"
          : "Needs configuration",
      detail:
        "Automatic collections are enabled after Online Store publication is configured.",
      owner: "App",
    },
    {
      name: "PitchPrint allowed hosts",
      state: parseJsonList(data.config.inkybayAllowedHostsJson).length
        ? "Ready"
        : "Needs configuration",
      detail: "Saved-design URLs are restricted to trusted PitchPrint hosts.",
      owner: "App",
    },
  ];
  const readyCount = checks.filter((check) => check.state === "Ready").length;
  const needsCount = checks.filter(
    (check) =>
      check.state === "Needs configuration" || check.state === "Missing",
  ).length;
  const conflictCount = checks.filter(
    (check) => check.state === "Conflict",
  ).length;

  return (
    <s-page heading={t("admin.generated.setup.setup_guide_6b2f076")}>
      <AdminStyles />
      <div className="setup-admin-page">
        <header className="setup-hero">
          <div>
            <span className="setup-eyebrow">
              {t("admin.generated.setup.creator_marketplace_setup_b28d163")}
            </span>
            <h1>{t("admin.generated.setup.app_readiness_e23f35a")}</h1>
            <p>
              {t(
                "admin.generated.setup.prepare_the_custom_house_creator_app_for_pitchprint_cu_1fef70c",
              )}
            </p>
          </div>
          <Form method="post">
            <SubmitButton name="intent" value="make-ready">
              {t("admin.generated.setup.make_app_defaults_ready_625c9fb")}
            </SubmitButton>
          </Form>
        </header>

        <section
          className="setup-summary-grid"
          aria-label={t("admin.generated.setup.readiness_summary_3be913a")}
        >
          <div className="setup-summary-card setup-summary-card--ready">
            <span>{t("admin.generated.setup.ready_20c7c55")}</span>
            <strong>{readyCount}</strong>
          </div>
          <div className="setup-summary-card setup-summary-card--needs">
            <span>{t("admin.generated.setup.needs_setup_522ebae")}</span>
            <strong>{needsCount}</strong>
          </div>
          <div className="setup-summary-card setup-summary-card--conflict">
            <span>{t("admin.generated.setup.conflicts_1e6b4f9")}</span>
            <strong>{conflictCount}</strong>
          </div>
        </section>

        <section className="setup-check-panel">
          <div className="setup-panel-heading">
            <h2>{t("admin.generated.setup.readiness_checklist_82c902a")}</h2>
            <p>
              {t(
                "admin.generated.setup.app_controlled_defaults_can_be_prepared_here_shopify_a_d2308ad",
              )}
            </p>
          </div>
          <div className="setup-check-list">
            {checks.map((check) => (
              <article className="setup-check-row" key={check.name}>
                <div className="setup-check-main">
                  <span
                    className={`setup-status-dot setup-status-dot--${check.state
                      .toLowerCase()
                      .replaceAll(" ", "-")}`}
                    aria-hidden="true"
                  />
                  <div>
                    <h3>{check.name}</h3>
                    <p>{check.detail}</p>
                  </div>
                </div>
                <div className="setup-check-meta">
                  <span
                    className={`setup-status-pill setup-status-pill--${check.state
                      .toLowerCase()
                      .replaceAll(" ", "-")}`}
                  >
                    {check.state}
                  </span>
                  <span className="setup-owner-pill">{check.owner}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </s-page>
  );
}

export function ErrorBoundary() {
  const { t } = useLocalization();
  useRouteError();
  return (
    <s-page heading={t("admin.generated.setup.setup_guide_6b2f076")}>
      <s-banner tone="critical">
        {t(
          "admin.generated.setup.the_setup_guide_could_not_be_loaded_sensitive_diagnost_042bfee",
        )}
      </s-banner>
    </s-page>
  );
}
export const headers: HeadersFunction = (args) => boundary.headers(args);
