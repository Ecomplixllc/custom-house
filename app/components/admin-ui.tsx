import { useNavigation, useRouteError } from "react-router";
import { useEffect } from "react";
import type { ReactNode } from "react";
import { useLocalization } from "../localization";

type SubmitButtonProps = {
  children: ReactNode;
  name?: string;
  value?: string;
  confirmMessage?: string;
};

export function SubmitButton({
  children,
  name,
  value,
  confirmMessage,
}: SubmitButtonProps) {
  const { t } = useLocalization();
  const navigation = useNavigation();
  const submitting = navigation.state === "submitting";

  return (
    <button
      type="submit"
      name={name}
      value={value}
      disabled={submitting}
      aria-busy={submitting}
      onClick={(event) => {
        if (confirmMessage && !window.confirm(confirmMessage)) {
          event.preventDefault();
        }
      }}
    >
      {submitting ? t("admin.common.working") : children}
    </button>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const { t } = useLocalization();
  const label =
    {
      PENDING: t("admin.status.pendingReview"),
      APPROVED: t("admin.status.approved"),
      REJECTED: t("admin.status.needsChanges"),
      SUSPENDED: t("admin.status.suspended"),
      PUBLISHING: t("admin.status.publishing"),
      PUBLISHED: t("admin.status.published"),
      FAILED: t("admin.status.failed"),
      ARCHIVED: t("admin.status.archived"),
      REQUESTED: t("admin.status.requested"),
      PROCESSING: t("admin.status.processing"),
      PAID: t("admin.status.paid"),
      CANCELLED: t("admin.status.cancelled"),
      PENDING_VERIFICATION: t("admin.status.pendingVerification"),
      VERIFIED: t("admin.status.verified"),
      DISABLED: t("admin.status.disabled"),
    }[status] ?? t("admin.common.unknown");

  return (
    <span className={`status-badge status-badge--${status.toLowerCase()}`}>
      {label}
    </span>
  );
}

const ADMIN_DETAILS_POPUP_SELECTOR = [
  "details.admin-notification-menu",
  "details.creator-more-menu",
  "details.creator-pending-reject-menu",
  "details.creator-delete-menu",
].join(", ");

function closeAdminDetailsPopups(except?: HTMLDetailsElement | null) {
  document
    .querySelectorAll<HTMLDetailsElement>(
      `${ADMIN_DETAILS_POPUP_SELECTOR}[open]`,
    )
    .forEach((details) => {
      if (details !== except) {
        details.open = false;
      }
    });
}

export function AdminStyles() {
  useEffect(() => {
    function openPopupFromTarget(target: EventTarget | null) {
      if (!(target instanceof Element)) return null;
      return target.closest<HTMLDetailsElement>(ADMIN_DETAILS_POPUP_SELECTOR);
    }

    function handlePointerDown(event: PointerEvent) {
      const activePopup = openPopupFromTarget(event.target);
      closeAdminDetailsPopups(activePopup);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      closeAdminDetailsPopups();
    }

    document.addEventListener("pointerdown", handlePointerDown, true);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown, true);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return null;
}

export function SafeAdminError({ heading }: { heading?: string }) {
  const { t } = useLocalization();
  useRouteError();

  return (
    <s-page heading={heading || t("admin.error.loadPage")}>
      <AdminStyles />
      <s-banner tone="critical">
        {t(
          "admin.generated.admin_ui.we_could_not_load_this_information_please_try_again_if_c653148",
        )}
      </s-banner>
    </s-page>
  );
}
