-- CreateTable
CREATE TABLE "hubspot_deal_owners" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "owner_name" TEXT NOT NULL,
    "owner_email" TEXT NOT NULL,
    "deal_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "hubspot_deal_owners_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "hubspot_deal_owners_id_nav_key" ON "hubspot_deal_owners"("id_nav");
