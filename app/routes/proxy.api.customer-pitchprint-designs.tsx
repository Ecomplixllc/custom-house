import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";
import {
  claimPendingCustomerPitchPrintDesign,
  createPendingCustomerPitchPrintDesign,
  latestCustomerPitchPrintDesign,
  saveAuthenticatedCustomerPitchPrintDesign,
  type CustomerPitchPrintSaveInput,
} from "../services/customer-pitchprint-designs.server";
import { DomainError } from "../services/domain";
import { apiData, apiError, jsonBody } from "../services/proxy.server";
import { enforceRateLimit } from "../services/rate-limit.server";
import { getStorefrontActor } from "../services/storefront-actor.server";

export async function loader({ request }: LoaderFunctionArgs) {
  try {
    const actor = await getStorefrontActor(request);
    enforceRateLimit(`${actor.shop}:customer-pitchprint-designs:read`, 60);
    if (!actor.customerId || actor.isCreator) {
      return apiData({ loggedIn: Boolean(actor.customerId), role: actor.role, design: null });
    }
    const productId = new URL(request.url).searchParams.get("product_id");
    const design = await latestCustomerPitchPrintDesign(actor.shop, actor.customerId, productId);
    return apiData({ loggedIn: true, role: actor.role, design });
  } catch (error) {
    return apiError(error);
  }
}

export async function action({ request }: ActionFunctionArgs) {
  try {
    const actor = await getStorefrontActor(request);
    enforceRateLimit(`${actor.shop}:customer-pitchprint-designs:write`, 20);
    const body = await jsonBody(request);
    const intent = String(body.intent ?? "");

    if (actor.isCreator) {
      return apiData({ role: actor.role, ignored: true, reason: "CREATOR_FLOW_PRESERVED" });
    }

    if (intent === "claim") {
      if (!actor.customerId) {
        throw new DomainError("CUSTOMER_LOGIN_REQUIRED", "Please sign in to recover this saved design.", 401);
      }
      const design = await claimPendingCustomerPitchPrintDesign(
        actor.shop,
        actor.customerId,
        String(body.pendingToken ?? ""),
      );
      return apiData({ loggedIn: true, role: actor.role, design });
    }

    if (intent !== "save") {
      throw new DomainError("INVALID_DESIGN_INTENT", "The saved-design request is invalid.");
    }

    if (actor.customerId) {
      const design = await saveAuthenticatedCustomerPitchPrintDesign(
        actor.shop,
        actor.customerId,
        body as CustomerPitchPrintSaveInput,
      );
      return apiData({ loggedIn: true, role: actor.role, requiresLogin: false, design });
    }

    const pending = await createPendingCustomerPitchPrintDesign(
      actor.shop,
      body as CustomerPitchPrintSaveInput,
    );
    return apiData({
      loggedIn: false,
      role: actor.role,
      requiresLogin: true,
      pendingToken: pending.pendingToken,
      expiresAt: pending.expiresAt,
    }, 201);
  } catch (error) {
    return apiError(error);
  }
}
