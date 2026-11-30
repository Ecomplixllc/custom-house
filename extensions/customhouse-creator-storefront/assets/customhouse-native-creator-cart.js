(() => {
  const PREPARE_ENDPOINT = "/apps/customhouse/api/native-creator-product-cart";

  function copyFor(form, key, fallback = "") {
    return form?.dataset?.[key] || fallback;
  }

  function localizedPrepareEndpoint() {
    const url = new URL(PREPARE_ENDPOINT, window.location.origin);
    const locale = String(document.documentElement.lang || "sv")
      .trim()
      .toLowerCase()
      .replace("_", "-")
      .split("-")[0];
    url.searchParams.set("locale", locale === "en" ? "en" : "sv");
    return url.toString();
  }

  function messageFor(form, text, isError = false) {
    const message = form.querySelector("[data-customhouse-native-cart-message]");
    if (!message) return;
    message.hidden = !text;
    message.textContent = text || "";
    message.dataset.tone = isError ? "critical" : "neutral";
  }

  async function jsonResponse(response, form) {
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.toLowerCase().includes("application/json")) {
      throw new Error(copyFor(form, "cartInvalidResponse"));
    }
    const body = await response.json();
    if (!response.ok || !body?.ok) {
      throw new Error(body?.error?.message || copyFor(form, "cartAddFailed"));
    }
    return body;
  }

  async function prepareCreatorCart(form) {
    const values = new FormData(form);
    const response = await fetch(localizedPrepareEndpoint(), {
      method: "POST",
      credentials: "same-origin",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        shopifyProductId: form.dataset.productId,
        selectedVariantId: values.get("id"),
        quantity: values.get("quantity"),
        nonReturnAcknowledged: values.get("nonReturnAcknowledged") === "true",
        termsAccepted: values.get("termsAccepted") === "true",
      }),
    });
    const body = await jsonResponse(response, form);
    return body.data?.cart;
  }

  async function addPreparedLines(cart, form) {
    if (!Array.isArray(cart?.items) || !cart.items.length) {
      throw new Error(copyFor(form, "cartNoLines"));
    }
    const response = await fetch("/cart/add.js", {
      method: "POST",
      credentials: "same-origin",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ items: cart.items }),
    });
    if (!response.ok) {
      let message = copyFor(form, "cartPreparedAddFailed");
      try {
        const body = await response.json();
        message = body?.description || body?.message || message;
      } catch {
        // Keep the safe storefront message when Shopify does not return JSON.
      }
      throw new Error(message);
    }
  }

  function bind(form) {
    if (form.dataset.customhouseNativeCartBound === "true") return;
    form.dataset.customhouseNativeCartBound = "true";
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const button = form.querySelector('button[type="submit"]');
      const originalLabel = button?.textContent || copyFor(form, "addToCart");
      if (button) {
        button.disabled = true;
        button.textContent = copyFor(form, "preparingCart");
      }
      messageFor(form, copyFor(form, "preparingProduct"));
      try {
        const cart = await prepareCreatorCart(form);
        await addPreparedLines(cart, form);
        messageFor(form, copyFor(form, "addedToCart"));
        window.location.assign("/cart");
      } catch (error) {
        messageFor(
          form,
          error instanceof Error
            ? error.message
            : copyFor(form, "cartAddFailed"),
          true,
        );
        if (button) {
          button.disabled = false;
          button.textContent = originalLabel;
        }
      }
    });
  }

  function initialize() {
    document
      .querySelectorAll("[data-customhouse-native-creator-cart]")
      .forEach(bind);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();
