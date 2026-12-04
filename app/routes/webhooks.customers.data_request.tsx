import type { ActionFunctionArgs } from "react-router";
import db from "../db.server";
import { authenticate } from "../shopify.server";
import { normalizeCustomerGid } from "../services/helium-sync.server";

export async function action({ request }: ActionFunctionArgs) {
  const { shop, payload } = await authenticate.webhook(request);
  const customerId = normalizeCustomerGid(
    (payload as { customer?: { id?: number | string } }).customer?.id ?? "",
  );
  const [creator, customerPitchPrintDesignCount, pendingPitchPrintDesignCount] =
    await Promise.all([
      db.creator.findUnique({
        where: { shop_customerId: { shop, customerId } },
        select: { id: true },
      }),
      db.customerPitchPrintDesign.count({ where: { shop, customerId } }),
      db.pendingCustomerPitchPrintDesign.count({
        where: { shop, claimedCustomerId: customerId },
      }),
    ]);
  await db.auditLog.create({
    data: {
      shop,
      actorType: "WEBHOOK",
      action: "privacy.data_request",
      entityType: "Customer",
      entityId: customerId,
      afterJson: JSON.stringify({
        creatorRecordFound: Boolean(creator),
        customerPitchPrintDesignCount,
        pendingPitchPrintDesignCount,
      }),
    },
  });
  return new Response(null, { status: 200 });
}
