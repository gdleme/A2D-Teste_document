/*
  Warnings:

  - You are about to alter the column `total_value` on the `hubspot_deal_quotes` table. The data in that column could be lost. The data in that column will be cast from `DoublePrecision` to `Decimal(15,2)`.

*/
-- AlterTable
ALTER TABLE "hubspot_deal_quotes" ALTER COLUMN "total_value" SET DATA TYPE DECIMAL(15,2);

-- CreateTable
CREATE TABLE "billing_statuses" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "billing_statuses_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "billings" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "note_number" TEXT,
    "pending_billing" DECIMAL(15,2) NOT NULL DEFAULT 0.00,
    "project_id" INTEGER NOT NULL,
    "task_id" INTEGER NOT NULL,
    "billing_status_id" INTEGER,
    "invoice_document_id" INTEGER,
    "billing_document_id" INTEGER,
    "boleto_document_id" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "billings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "billing_statuses_id_nav_key" ON "billing_statuses"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "billing_statuses_title_key" ON "billing_statuses"("title");

-- CreateIndex
CREATE UNIQUE INDEX "billings_id_nav_key" ON "billings"("id_nav");

-- AddForeignKey
ALTER TABLE "billings" ADD CONSTRAINT "billings_task_id_fkey" FOREIGN KEY ("task_id") REFERENCES "tasks"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "billings" ADD CONSTRAINT "billings_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "billings" ADD CONSTRAINT "billings_billing_status_id_fkey" FOREIGN KEY ("billing_status_id") REFERENCES "billing_statuses"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "billings" ADD CONSTRAINT "billings_invoice_document_id_fkey" FOREIGN KEY ("invoice_document_id") REFERENCES "documents"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "billings" ADD CONSTRAINT "billings_billing_document_id_fkey" FOREIGN KEY ("billing_document_id") REFERENCES "documents"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "billings" ADD CONSTRAINT "billings_boleto_document_id_fkey" FOREIGN KEY ("boleto_document_id") REFERENCES "documents"("id") ON DELETE SET NULL ON UPDATE CASCADE;
