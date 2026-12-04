import type { ActionFunctionArgs } from "react-router";
import db from "../db.server";
import { normalizeCustomerGid } from "../services/helium-sync.server";
import { authenticate } from "../shopify.server";

export async function action({ request }: ActionFunctionArgs) {
  const { shop, payload } = await authenticate.webhook(request);
  const customerId = normalizeCustomerGid(
    (payload as { customer?: { id?: number | string } }).customer?.id ?? "",
  );
  const creator = await db.creator.findUnique({
    where: { shop_customerId: { shop, customerId } },
  });

  await db.$transaction(async (transaction) => {
    await transaction.customerPitchPrintDesign.deleteMany({
      where: { shop, customerId },
    });
    await transaction.pendingCustomerPitchPrintDesign.deleteMany({
      where: { shop, claimedCustomerId: customerId },
    });
    if (!creator) return;
    await transaction.creatorApplication.deleteMany({
      where: { creatorId: creator.id },
    });
    await transaction.designSubmission.deleteMany({
      where: { creatorId: creator.id },
    });
    await transaction.creator.delete({ where: { id: creator.id } });
  });

  return new Response();
}
