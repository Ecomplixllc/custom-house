-- Regular-customer PitchPrint persistence is isolated from Creator records.
CREATE TABLE "CustomerPitchPrintDesign" (
    "id" TEXT NOT NULL,
    "shop" TEXT NOT NULL,
    "customerId" TEXT NOT NULL,
    "pitchprintProjectId" TEXT NOT NULL,
    "pitchprintDesignId" TEXT NOT NULL,
    "shopifyProductId" TEXT NOT NULL,
    "shopifyVariantId" TEXT,
    "selectionStateJson" TEXT NOT NULL DEFAULT '{}',
    "previewUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CustomerPitchPrintDesign_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "PendingCustomerPitchPrintDesign" (
    "id" TEXT NOT NULL,
    "shop" TEXT NOT NULL,
    "tokenHash" TEXT NOT NULL,
    "pitchprintProjectId" TEXT NOT NULL,
    "pitchprintDesignId" TEXT NOT NULL,
    "shopifyProductId" TEXT NOT NULL,
    "shopifyVariantId" TEXT,
    "selectionStateJson" TEXT NOT NULL DEFAULT '{}',
    "previewUrl" TEXT,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "claimedAt" TIMESTAMP(3),
    "claimedCustomerId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PendingCustomerPitchPrintDesign_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "CustomerPitchPrintDesign_shop_pitchprintProjectId_key"
ON "CustomerPitchPrintDesign"("shop", "pitchprintProjectId");

CREATE INDEX "CustomerPitchPrintDesign_shop_customerId_shopifyProductId_updatedAt_idx"
ON "CustomerPitchPrintDesign"("shop", "customerId", "shopifyProductId", "updatedAt");

CREATE UNIQUE INDEX "PendingCustomerPitchPrintDesign_tokenHash_key"
ON "PendingCustomerPitchPrintDesign"("tokenHash");

CREATE UNIQUE INDEX "PendingCustomerPitchPrintDesign_shop_pitchprintProjectId_key"
ON "PendingCustomerPitchPrintDesign"("shop", "pitchprintProjectId");

CREATE INDEX "PendingCustomerPitchPrintDesign_shop_expiresAt_idx"
ON "PendingCustomerPitchPrintDesign"("shop", "expiresAt");
