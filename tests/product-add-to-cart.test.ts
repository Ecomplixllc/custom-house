import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";

function productScript() {
  const liquid = readFileSync("theme-live-cart/blocks/_product-details.liquid", "utf8");
  const start = liquid.indexOf("<script>");
  const end = liquid.indexOf("</script>", start);
  return liquid
    .slice(start + "<script>".length, end)
    .replaceAll("{{ section.id }}", "section")
    .replace(/\{\{[^}]+\}\}/g, JSON.stringify("translated text"))
    .replace(
      "window.location.href = getShopifyRoute('cart');",
      "window.__redirectedToCart = true;",
    );
}

test("Add to Cart posts the configured variant without dispatching the PitchPrint trigger", async () => {
  const dom = new JSDOM(`
    <div id="ProductInformation-section">
      <div
        data-marked-product-actions
        data-force-allow-purchase="false"
        data-customhouse-pitchprint-required="true"
        data-product-variants='[{"id":101,"available":true,"options":["Green"]}]'
      >
        <form class="marked-product-form">
          <input name="id" value="101">
          <input class="marked-product-actions__qty-input" name="quantity" value="2">
          <button type="submit" data-add-to-cart-button>
            <span data-add-to-cart-label>Lägg i varukorg</span>
          </button>
        </form>
        <button type="button" data-pitchprint-customize-trigger>Designa nu</button>
        <p data-cart-status hidden></p>
      </div>
    </div>
  `, { url: "https://customhouse.se/products/t-shirt", runScripts: "outside-only" });

  const requests: Array<{ url: string; init?: RequestInit }> = [];
  let customizeClicks = 0;
  const customizeButton = dom.window.document.querySelector("[data-pitchprint-customize-trigger]")!;
  customizeButton.addEventListener("click", () => { customizeClicks += 1; });
  dom.window.fetch = (async (url: string | URL, init?: RequestInit) => {
    requests.push({ url: String(url), init });
    return new Response(JSON.stringify({ items: [{ id: 101, quantity: 2 }] }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  }) as typeof fetch;
  Object.defineProperty(dom.window, "Shopify", { value: { routes: { root: "/" } } });
  dom.window.eval(productScript());

  (dom.window.document.querySelector("[data-add-to-cart-button]") as HTMLButtonElement).click();
  await new Promise((resolve) => setTimeout(resolve, 0));

  assert.equal(customizeClicks, 0);
  assert.equal(requests.length, 1);
  assert.equal(requests[0].url, "/cart/add.js");
  assert.deepEqual(JSON.parse(String(requests[0].init?.body)), {
    items: [{ id: 101, quantity: 2 }],
  });
});
