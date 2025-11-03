-- CreateTable
CREATE TABLE "hubspot_deal_quotes" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "deal_id" TEXT NOT NULL,
    "approved_at" TIMESTAMP(3) NOT NULL,
    "total_value" DOUBLE PRECISION NOT NULL,
    "document_url" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "hubspot_deal_quotes_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "hubspot_deal_quotes_id_nav_key" ON "hubspot_deal_quotes"("id_nav");
