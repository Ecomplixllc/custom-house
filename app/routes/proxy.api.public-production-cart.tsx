import type { ActionFunctionArgs } from "react-router";
import {
  jsonSafePublicProductionCart,
  preparePublicProductionCart,
  type PublicProductionCartInput,
} from "../services/production-method-cart.server";
import { verifyPitchPrintProjectSource } from "../services/pitchprint-project-fetch.server";
import {
  apiData,
  apiError,
  jsonBody,
  proxyContext,
} from "../services/proxy.server";
import { enforceRateLimit } from "../services/rate-limit.server";

export async function action({ request }: ActionFunctionArgs) {
  try {
    const context = await proxyContext(request, false);
    enforceRateLimit(`${context.shop}:public-production-cart`);
    const input = (await jsonBody(request)) as PublicProductionCartInput;
    await verifyPitchPrintProjectSource(
      input.pitchprintProjectId,
      input.pitchprintDesignId,
    );
    const cart = await preparePublicProductionCart(
      context.shop,
      input,
      context.client,
    );
    return apiData({
      items: cart.items,
      cart: jsonSafePublicProductionCart(cart),
    });
  } catch (error) {
    return apiError(error);
  }
}
