import { useLocalization } from "../localization";
export default function AdditionalPage() {
  const { t } = useLocalization();
  return (
    <s-page heading={t("admin.generated.additional.additional_page_2f63fa0")}>
      <s-section
        heading={t("admin.generated.additional.multiple_pages_a2c8d4e")}
      >
        <s-paragraph>
          {t(
            "admin.generated.additional.the_app_template_comes_with_an_additional_page_which_d_f1bf79b",
          )}{" "}
          <s-link
            href="https://shopify.dev/docs/apps/tools/app-bridge"
            target="_blank"
          >
            {t("admin.generated.additional.app_bridge_cd96e72")}
          </s-link>
          .
        </s-paragraph>
        <s-paragraph>
          {t(
            "admin.generated.additional.to_create_your_own_page_and_have_it_show_up_in_the_app_19ab192",
          )}
          <code>{t("admin.generated.additional.app_routes_3247551")}</code>
          {t("admin.generated.additional.and_a_link_to_it_in_the_8d105ed")}{" "}
          <code>{t("admin.generated.additional.ui_nav_menu_66b692d")}</code>
          {t("admin.generated.additional.component_found_in_debaa4b")}{" "}
          <code>
            {t("admin.generated.additional.app_routes_app_jsx_2f8f9fd")}
          </code>
          .
        </s-paragraph>
      </s-section>
      <s-section
        slot="aside"
        heading={t("admin.generated.additional.resources_87df60d")}
      >
        <s-unordered-list>
          <s-list-item>
            <s-link
              href="https://shopify.dev/docs/apps/design-guidelines/navigation#app-nav"
              target="_blank"
            >
              {t("admin.generated.additional.app_nav_best_practices_982f042")}
            </s-link>
          </s-list-item>
        </s-unordered-list>
      </s-section>
    </s-page>
  );
}
