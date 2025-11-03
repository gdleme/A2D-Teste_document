/*
  Warnings:

  - You are about to drop the column `document_id` on the `history_governance_licenses` table. All the data in the column will be lost.
  - You are about to drop the `license_types` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "history_governance_licenses" DROP CONSTRAINT "history_governance_licenses_document_id_fkey";

-- DropForeignKey
ALTER TABLE "license_types" DROP CONSTRAINT "license_types_institution_id_fkey";

-- AlterTable
ALTER TABLE "history_governance_licenses" DROP COLUMN "document_id";

-- AlterTable
ALTER TABLE "licenses" ADD COLUMN     "days_before_notification" INTEGER[],
ADD COLUMN     "institution_id" INTEGER,
ADD COLUMN     "phase" VARCHAR(255);

-- DropTable
DROP TABLE "license_types";

-- CreateTable
CREATE TABLE "history_governance_license_documents" (
    "id" SERIAL NOT NULL,
    "history_governance_license_id" INTEGER NOT NULL,
    "document_id" INTEGER NOT NULL,

    CONSTRAINT "history_governance_license_documents_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "history_governance_license_documents_history_governance_lic_key" ON "history_governance_license_documents"("history_governance_license_id", "document_id");

-- AddForeignKey
ALTER TABLE "licenses" ADD CONSTRAINT "licenses_institution_id_fkey" FOREIGN KEY ("institution_id") REFERENCES "institutions"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_governance_license_documents" ADD CONSTRAINT "history_governance_license_documents_history_governance_li_fkey" FOREIGN KEY ("history_governance_license_id") REFERENCES "history_governance_licenses"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_governance_license_documents" ADD CONSTRAINT "history_governance_license_documents_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "documents"("id") ON DELETE CASCADE ON UPDATE CASCADE;
