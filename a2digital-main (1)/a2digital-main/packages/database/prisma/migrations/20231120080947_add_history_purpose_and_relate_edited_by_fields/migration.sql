-- AlterTable
ALTER TABLE "HistoryGovernanceAdministrator" ADD COLUMN     "document_id" INTEGER,
ADD COLUMN     "edited_at" TIMESTAMP(3),
ADD COLUMN     "edited_by" INTEGER,
ADD COLUMN     "userId" INTEGER;

-- AlterTable
ALTER TABLE "history_addresses" ADD COLUMN     "edited_at" TIMESTAMP(3),
ADD COLUMN     "edited_by" INTEGER;

-- AlterTable
ALTER TABLE "history_cnpj_status" ADD COLUMN     "edited_at" TIMESTAMP(3),
ADD COLUMN     "edited_by" INTEGER;

-- AlterTable
ALTER TABLE "history_company_types" ADD COLUMN     "edited_at" TIMESTAMP(3),
ADD COLUMN     "edited_by" INTEGER;

-- AlterTable
ALTER TABLE "history_governance_branches" ADD COLUMN     "edited_at" TIMESTAMP(3),
ADD COLUMN     "edited_by" INTEGER;

-- AlterTable
ALTER TABLE "history_governance_cnaes" ADD COLUMN     "edited_at" TIMESTAMP(3),
ADD COLUMN     "edited_by" INTEGER;

-- AlterTable
ALTER TABLE "history_governance_licenses" ADD COLUMN     "edited_at" TIMESTAMP(3),
ADD COLUMN     "edited_by" INTEGER;

-- AlterTable
ALTER TABLE "history_legal_names" ADD COLUMN     "edited_at" TIMESTAMP(3),
ADD COLUMN     "edited_by" INTEGER;

-- AlterTable
ALTER TABLE "history_nires" ADD COLUMN     "edited_at" TIMESTAMP(3),
ADD COLUMN     "edited_by" INTEGER;

-- AlterTable
ALTER TABLE "history_share_capitals" ADD COLUMN     "edited_at" TIMESTAMP(3),
ADD COLUMN     "edited_by" INTEGER;

-- AlterTable
ALTER TABLE "history_state_registrations" ADD COLUMN     "edited_at" TIMESTAMP(3),
ADD COLUMN     "edited_by" INTEGER;

-- CreateTable
CREATE TABLE "HistoryObjectPurpose" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "governance_id" INTEGER NOT NULL,
    "object_purpose" TEXT NOT NULL,
    "object_purpose_at" TEXT NOT NULL,
    "version" INTEGER NOT NULL,
    "document_id" INTEGER,
    "operated_at" TIMESTAMP(3) NOT NULL,
    "edited_by" INTEGER,
    "edited_at" TIMESTAMP(3),
    "created_by" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "userId" INTEGER,

    CONSTRAINT "HistoryObjectPurpose_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "HistoryObjectPurpose_id_nav_key" ON "HistoryObjectPurpose"("id_nav");

-- AddForeignKey
ALTER TABLE "history_legal_names" ADD CONSTRAINT "history_legal_names_edited_by_fkey" FOREIGN KEY ("edited_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_cnpj_status" ADD CONSTRAINT "history_cnpj_status_edited_by_fkey" FOREIGN KEY ("edited_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_company_types" ADD CONSTRAINT "history_company_types_edited_by_fkey" FOREIGN KEY ("edited_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_share_capitals" ADD CONSTRAINT "history_share_capitals_edited_by_fkey" FOREIGN KEY ("edited_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_addresses" ADD CONSTRAINT "history_addresses_edited_by_fkey" FOREIGN KEY ("edited_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_state_registrations" ADD CONSTRAINT "history_state_registrations_edited_by_fkey" FOREIGN KEY ("edited_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_nires" ADD CONSTRAINT "history_nires_edited_by_fkey" FOREIGN KEY ("edited_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_governance_cnaes" ADD CONSTRAINT "history_governance_cnaes_edited_by_fkey" FOREIGN KEY ("edited_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_governance_licenses" ADD CONSTRAINT "history_governance_licenses_edited_by_fkey" FOREIGN KEY ("edited_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_governance_branches" ADD CONSTRAINT "history_governance_branches_edited_by_fkey" FOREIGN KEY ("edited_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GovernanceAdministrator" ADD CONSTRAINT "GovernanceAdministrator_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HistoryGovernanceAdministrator" ADD CONSTRAINT "HistoryGovernanceAdministrator_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HistoryGovernanceAdministrator" ADD CONSTRAINT "HistoryGovernanceAdministrator_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "documents"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HistoryGovernanceAdministrator" ADD CONSTRAINT "HistoryGovernanceAdministrator_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HistoryGovernanceAdministrator" ADD CONSTRAINT "HistoryGovernanceAdministrator_edited_by_fkey" FOREIGN KEY ("edited_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HistoryGovernanceAdministrator" ADD CONSTRAINT "HistoryGovernanceAdministrator_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HistoryObjectPurpose" ADD CONSTRAINT "HistoryObjectPurpose_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HistoryObjectPurpose" ADD CONSTRAINT "HistoryObjectPurpose_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "documents"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HistoryObjectPurpose" ADD CONSTRAINT "HistoryObjectPurpose_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HistoryObjectPurpose" ADD CONSTRAINT "HistoryObjectPurpose_edited_by_fkey" FOREIGN KEY ("edited_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HistoryObjectPurpose" ADD CONSTRAINT "HistoryObjectPurpose_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
