-- CreateEnum
CREATE TYPE "ShareCapitalType" AS ENUM ('POSITIVE', 'NEGATIVE');

-- CreateTable
CREATE TABLE "history_share_capitals" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "governance_id" INTEGER NOT NULL,
    "share_capital_type" "ShareCapitalType" NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "stock" INTEGER,
    "holded_stock" INTEGER,
    "document_id" INTEGER,
    "version" INTEGER NOT NULL,
    "created_by" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "history_share_capitals_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "history_share_capitals_id_nav_key" ON "history_share_capitals"("id_nav");

-- AddForeignKey
ALTER TABLE "history_share_capitals" ADD CONSTRAINT "history_share_capitals_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_share_capitals" ADD CONSTRAINT "history_share_capitals_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "documents"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_share_capitals" ADD CONSTRAINT "history_share_capitals_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
