import type {
  ActionFunctionArgs,
  HeadersFunction,
  LoaderFunctionArgs,
} from "react-router";
import { Form, useLoaderData } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import {
  AdminStyles,
  SafeAdminError,
  SubmitButton,
} from "../components/admin-ui";
import db from "../db.server";
import { authenticate } from "../shopify.server";
import { parseJsonList } from "../services/domain";
import { useLocalization } from "../localization";
import {
  cleanWelcomeEmailContent,
  creatorWelcomeEmailTransportStatus,
  DEFAULT_CREATOR_WELCOME_BODY,
  DEFAULT_CREATOR_WELCOME_SUBJECT,
} from "../services/creator-welcome-email.server";
import {
  cleanCreatorTermsContent,
  DEFAULT_CREATOR_TERMS_BODY,
  DEFAULT_CREATOR_TERMS_TITLE,
} from "../services/creator-terms";

export async function loader({ request }: LoaderFunctionArgs) {
  const { session } = await authenticate.admin(request);
  const config = await db.shopConfig.upsert({
    where: { shop: session.shop },
    update: {},
    create: { shop: session.shop },
  });
  const welcomeEmailTransport = creatorWelcomeEmailTransportStatus();
  return {
    config,
    creatorTermsUrl: `https://${session.shop}/apps/customhouse/creator-terms`,
    welcomeEmailTransportConfigured: welcomeEmailTransport.configured,
    welcomeEmailTransportMissing: welcomeEmailTransport.missing,
  };
}

export async function action({ request }: ActionFunctionArgs) {
  const { session } = await authenticate.admin(request);
  const form = await request.formData();
  const intent = String(form.get("intent") || "save");

  if (intent === "reset-welcome-email") {
    return db.shopConfig.upsert({
      where: { shop: session.shop },
      create: {
        shop: session.shop,
        creatorWelcomeEmailSubject: DEFAULT_CREATOR_WELCOME_SUBJECT,
        creatorWelcomeEmailBody: DEFAULT_CREATOR_WELCOME_BODY,
      },
      update: {
        creatorWelcomeEmailSubject: DEFAULT_CREATOR_WELCOME_SUBJECT,
        creatorWelcomeEmailBody: DEFAULT_CREATOR_WELCOME_BODY,
      },
    });
  }

  if (intent === "reset-defaults") {
    return db.shopConfig.upsert({
      where: { shop: session.shop },
      create: { shop: session.shop },
      update: {
        creatorApplicationsEnabled: true,
        allowReapplicationAfterRejection: false,
        requireAdminApproval: true,
        automaticCollectionCreationEnabled: true,
        collectionTitleTemplate: "{creatorName} Designs",
        collectionHandleSuffix: "designs",
        onlineStorePublicationId: null,
        creatorProfileMetaobjectType: null,
        creatorProfileFieldMapJson: null,
        inkybayAllowedHostsJson: JSON.stringify(["pitchprint.com"]),
        inkybayBuyOnlyHiddenSelectorsJson: "[]",
        creatorWelcomeEmailSubject: DEFAULT_CREATOR_WELCOME_SUBJECT,
        creatorWelcomeEmailBody: DEFAULT_CREATOR_WELCOME_BODY,
        creatorTermsTitle: DEFAULT_CREATOR_TERMS_TITLE,
        creatorTermsBody: DEFAULT_CREATOR_TERMS_BODY,
      },
    });
  }

  const hosts = String(form.get("hosts") || "")
    .split(/[\s,]+/)
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);
  const selectors = String(form.get("selectors") || "")
    .split(/\r?\n/)
    .map((value) => value.trim())
    .filter(Boolean);
  const welcomeEmail = cleanWelcomeEmailContent(
    form.get("creatorWelcomeEmailSubject"),
    form.get("creatorWelcomeEmailBody"),
  );
  const creatorTerms = cleanCreatorTermsContent(
    form.get("creatorTermsTitle"),
    form.get("creatorTermsBody"),
  );

  const settings = {
    creatorApplicationsEnabled: form.has("applications"),
    allowReapplicationAfterRejection: form.has("reapplication"),
    requireAdminApproval: form.has("approval"),
    automaticCollectionCreationEnabled: form.has("collections"),
    collectionTitleTemplate: String(
      form.get("titleTemplate") || "{creatorName} Designs",
    ),
    collectionHandleSuffix: String(form.get("handleSuffix") || "designs"),
    onlineStorePublicationId: String(form.get("publicationId") || "") || null,
    creatorProfileMetaobjectType:
      String(form.get("metaobjectType") || "") || null,
    creatorProfileFieldMapJson: String(form.get("fieldMap") || "") || null,
    inkybayAllowedHostsJson: JSON.stringify([
      ...new Set([...hosts, "pitchprint.com"]),
    ]),
    inkybayBuyOnlyHiddenSelectorsJson: JSON.stringify(selectors),
    creatorWelcomeEmailSubject: welcomeEmail.subject,
    creatorWelcomeEmailBody: welcomeEmail.body,
    creatorTermsTitle: creatorTerms.title,
    creatorTermsBody: creatorTerms.body,
  };

  return db.shopConfig.upsert({
    where: { shop: session.shop },
    create: { shop: session.shop, ...settings },
    update: settings,
  });
}

export default function Settings() {
  const { t } = useLocalization();
  const {
    config,
    creatorTermsUrl,
    welcomeEmailTransportConfigured,
    welcomeEmailTransportMissing,
  } = useLoaderData<typeof loader>();

  return (
    <s-page
      heading={t(
        "admin.generated.settings.creator_marketplace_settings_59b8a03",
      )}
    >
      <AdminStyles />
      <div className="settings-admin-page">
        <header className="settings-admin-header">
          <div>
            <h1>
              {t(
                "admin.generated.settings.creator_marketplace_settings_59b8a03",
              )}
            </h1>
            <p>
              {t(
                "admin.generated.settings.configure_creator_applications_collection_rules_pitchp_fa81633",
              )}
            </p>
          </div>
          <a href="/app/setup" className="settings-learn-link">
            {t("admin.generated.settings.setup_guide_6b2f076")}
          </a>
        </header>

        <Form method="post" className="settings-form">
          <div className="settings-grid">
            <section className="settings-card">
              <div className="settings-card-heading">
                <span className="settings-icon settings-icon--general" />
                <div>
                  <h2>
                    {t("admin.generated.settings.general_settings_71dd223")}
                  </h2>
                  <p>
                    {t(
                      "admin.generated.settings.control_creator_application_behavior_and_approvals_cb2cd35",
                    )}
                  </p>
                </div>
              </div>
              <div className="settings-toggle-list">
                <label className="settings-toggle-row">
                  <span>
                    {t(
                      "admin.generated.settings.enable_creator_applications_6a3d9fd",
                    )}
                  </span>
                  <input
                    type="checkbox"
                    name="applications"
                    defaultChecked={config.creatorApplicationsEnabled}
                  />
                </label>
                <label className="settings-toggle-row">
                  <span>
                    {t(
                      "admin.generated.settings.allow_reapplication_after_rejection_0ae2950",
                    )}
                  </span>
                  <input
                    type="checkbox"
                    name="reapplication"
                    defaultChecked={config.allowReapplicationAfterRejection}
                  />
                </label>
                <label className="settings-toggle-row">
                  <span>
                    {t(
                      "admin.generated.settings.require_admin_approval_da357e4",
                    )}
                  </span>
                  <input
                    type="checkbox"
                    name="approval"
                    defaultChecked={config.requireAdminApproval}
                  />
                </label>
                <label className="settings-toggle-row">
                  <span>
                    {t(
                      "admin.generated.settings.create_creator_collections_8b48373",
                    )}
                  </span>
                  <input
                    type="checkbox"
                    name="collections"
                    defaultChecked={config.automaticCollectionCreationEnabled}
                  />
                </label>
              </div>
            </section>

            <section className="settings-card settings-card--wide">
              <div className="settings-card-heading">
                <span className="settings-icon settings-icon--general" />
                <div>
                  <h2>
                    {t(
                      "admin.generated.settings.creator_welcome_email_db43d22",
                    )}
                  </h2>
                  <p>
                    {t(
                      "admin.generated.settings.edit_the_message_used_for_future_creator_approval_tran_9feb4f5",
                    )}
                    {t("admin.generated.settings.creator_name_ad27e78")}
                    {t("admin.generated.settings.and_cffa50a")}
                    {t("admin.generated.settings.dashboard_url_4bbd58d")}.
                  </p>
                </div>
                <span
                  className={`settings-map-status${welcomeEmailTransportConfigured ? " settings-map-status--ok" : ""}`}
                >
                  {welcomeEmailTransportConfigured
                    ? "Configured"
                    : "Not configured"}
                </span>
              </div>
              <div className="settings-field-stack">
                <div>
                  <strong>
                    {t(
                      "admin.generated.settings.welcome_email_delivery_6aa07d6",
                    )}
                  </strong>
                  <p>
                    {welcomeEmailTransportConfigured
                      ? "Resend is connected. Welcome emails can be delivered after Creator approval."
                      : `Welcome emails are saved, but delivery requires these server variables: ${welcomeEmailTransportMissing.join(", ")}.`}
                  </p>
                </div>
                <label>
                  <span>{t("admin.generated.settings.subject_8d183db")}</span>
                  <input
                    name="creatorWelcomeEmailSubject"
                    maxLength={200}
                    defaultValue={config.creatorWelcomeEmailSubject}
                    required
                  />
                </label>
                <label>
                  <span>
                    {t("admin.generated.settings.body_content_6f82e5b")}
                  </span>
                  <textarea
                    name="creatorWelcomeEmailBody"
                    rows={12}
                    maxLength={10000}
                    defaultValue={config.creatorWelcomeEmailBody}
                    required
                  />
                </label>
                <SubmitButton
                  name="intent"
                  value="reset-welcome-email"
                  confirmMessage="Reset the Creator welcome email to the CustomHouse default?"
                >
                  {t(
                    "admin.generated.settings.reset_welcome_email_to_default_0eccd63",
                  )}
                </SubmitButton>
              </div>
            </section>

            <section className="settings-card settings-card--wide">
              <div className="settings-card-heading">
                <span className="settings-icon settings-icon--general" />
                <div>
                  <h2>
                    {t(
                      "admin.generated.settings.creator_terms_conditions_88f3105",
                    )}
                  </h2>
                  <p>
                    {t(
                      "admin.generated.settings.paste_the_legal_text_shown_to_applicants_the_applicati_9d2f784",
                    )}
                  </p>
                </div>
                <a
                  className="settings-learn-link"
                  href={creatorTermsUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t("admin.generated.settings.open_public_page_d3d15f0")}
                </a>
              </div>
              <div className="settings-field-stack">
                <label>
                  <span>
                    {t("admin.generated.settings.page_title_015b739")}
                  </span>
                  <input
                    name="creatorTermsTitle"
                    maxLength={200}
                    defaultValue={config.creatorTermsTitle}
                    required
                  />
                </label>
                <label>
                  <span>
                    {t("admin.generated.settings.legal_text_455d4ca")}
                  </span>
                  <textarea
                    name="creatorTermsBody"
                    rows={18}
                    maxLength={50000}
                    defaultValue={config.creatorTermsBody}
                    required
                  />
                  <small>
                    {t(
                      "admin.generated.settings.paragraphs_and_line_breaks_are_preserved_plain_text_is_fa6a463",
                    )}
                  </small>
                </label>
              </div>
            </section>

            <section className="settings-card">
              <div className="settings-card-heading">
                <span className="settings-icon settings-icon--collection" />
                <div>
                  <h2>
                    {t("admin.generated.settings.collection_settings_7068dde")}
                  </h2>
                  <p>
                    {t(
                      "admin.generated.settings.configure_collection_creation_for_creator_products_4a1b90c",
                    )}
                  </p>
                </div>
              </div>
              <div className="settings-field-stack">
                <label>
                  <span>
                    {t("admin.generated.settings.collection_title_2ff5b36")}
                  </span>
                  <input
                    name="titleTemplate"
                    defaultValue={config.collectionTitleTemplate}
                  />
                </label>
                <label>
                  <span>
                    {t("admin.generated.settings.handle_suffix_f323d11")}
                  </span>
                  <input
                    name="handleSuffix"
                    defaultValue={config.collectionHandleSuffix}
                  />
                </label>
                <label>
                  <span>
                    {t(
                      "admin.generated.settings.online_store_publication_gid_1077ac1",
                    )}
                  </span>
                  <input
                    name="publicationId"
                    defaultValue={config.onlineStorePublicationId ?? ""}
                    placeholder={t(
                      "admin.generated.settings.gid_shopify_publication_3827b5b",
                    )}
                  />
                </label>
              </div>
            </section>

            <section className="settings-card">
              <div className="settings-card-heading">
                <span className="settings-icon settings-icon--integration" />
                <div>
                  <h2>
                    {t("admin.generated.settings.integration_settings_a7fb09a")}
                  </h2>
                  <p>
                    {t(
                      "admin.generated.settings.configure_pitchprint_and_profile_metaobject_mapping_182298b",
                    )}
                  </p>
                </div>
              </div>
              <div className="settings-field-stack">
                <label>
                  <span>
                    {t(
                      "admin.generated.settings.allowed_pitchprint_hosts_2487500",
                    )}
                  </span>
                  <textarea
                    name="hosts"
                    rows={4}
                    defaultValue={parseJsonList(
                      config.inkybayAllowedHostsJson,
                    ).join("\n")}
                    placeholder={t(
                      "admin.generated.settings.pitchprint_com_custom_pitchprint_com_8558a39",
                    )}
                  />
                  <small>
                    {t("admin.generated.settings.one_host_per_line_6514be4")}
                  </small>
                </label>
                <label>
                  <span>
                    {t("admin.generated.settings.buy_only_selectors_e208aaa")}
                  </span>
                  <textarea
                    name="selectors"
                    rows={4}
                    defaultValue={parseJsonList(
                      config.inkybayBuyOnlyHiddenSelectorsJson,
                    ).join("\n")}
                    placeholder={t(
                      "admin.generated.settings.buy_button_product_form_submit_3ecf3b2",
                    )}
                  />
                  <small>
                    {t(
                      "admin.generated.settings.one_selector_per_line_65cd7fe",
                    )}
                  </small>
                </label>
                <label>
                  <span>
                    {t(
                      "admin.generated.settings.creator_metaobject_type_3067c74",
                    )}
                  </span>
                  <input
                    name="metaobjectType"
                    defaultValue={config.creatorProfileMetaobjectType ?? ""}
                    placeholder={t(
                      "admin.generated.settings.creator_profile_ab2946a",
                    )}
                  />
                </label>
                <label>
                  <span>
                    {t("admin.generated.settings.field_map_json_fbc4f87")}
                  </span>
                  <textarea
                    name="fieldMap"
                    rows={6}
                    defaultValue={config.creatorProfileFieldMapJson ?? ""}
                    placeholder={t(
                      "admin.generated.settings.legal_name_legalname_display_name_displayname_d841339",
                    )}
                  />
                  <small>
                    {t(
                      "admin.generated.settings.json_object_mapping_custom_house_creator_profile_field_bf231d1",
                    )}
                  </small>
                </label>
              </div>
            </section>
          </div>

          <div className="settings-action-bar">
            <SubmitButton
              name="intent"
              value="reset-defaults"
              confirmMessage="Reset creator marketplace settings to defaults?"
            >
              {t("admin.generated.settings.reset_to_defaults_ddefe47")}
            </SubmitButton>
            <button type="reset" className="settings-secondary-button">
              {t("admin.generated.settings.discard_changes_fa8fc04")}
            </button>
            <SubmitButton name="intent" value="save">
              {t("admin.generated.settings.save_settings_913aba9")}
            </SubmitButton>
          </div>
        </Form>
      </div>
    </s-page>
  );
}

export function ErrorBoundary() {
  const { t } = useLocalization();
  return (
    <SafeAdminError
      heading={t(
        "admin.generated.settings.creator_marketplace_settings_59b8a03",
      )}
    />
  );
}

export const headers: HeadersFunction = (args) => boundary.headers(args);
