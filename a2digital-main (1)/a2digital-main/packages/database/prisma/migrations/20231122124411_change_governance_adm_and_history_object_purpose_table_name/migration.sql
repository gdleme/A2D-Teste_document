/*
  Warnings:

  - You are about to drop the `GovernanceAdministrator` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `HistoryGovernanceAdministrator` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `HistoryObjectPurpose` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "GovernanceAdministrator" DROP CONSTRAINT "GovernanceAdministrator_governance_id_fkey";

-- DropForeignKey
ALTER TABLE "HistoryGovernanceAdministrator" DROP CONSTRAINT "HistoryGovernanceAdministrator_created_by_fkey";

-- DropForeignKey
ALTER TABLE "HistoryGovernanceAdministrator" DROP CONSTRAINT "HistoryGovernanceAdministrator_document_id_fkey";

-- DropForeignKey
ALTER TABLE "HistoryGovernanceAdministrator" DROP CONSTRAINT "HistoryGovernanceAdministrator_edited_by_fkey";

-- DropForeignKey
ALTER TABLE "HistoryGovernanceAdministrator" DROP CONSTRAINT "HistoryGovernanceAdministrator_governance_id_fkey";

-- DropForeignKey
ALTER TABLE "HistoryObjectPurpose" DROP CONSTRAINT "HistoryObjectPurpose_created_by_fkey";

-- DropForeignKey
ALTER TABLE "HistoryObjectPurpose" DROP CONSTRAINT "HistoryObjectPurpose_document_id_fkey";

-- DropForeignKey
ALTER TABLE "HistoryObjectPurpose" DROP CONSTRAINT "HistoryObjectPurpose_edited_by_fkey";

-- DropForeignKey
ALTER TABLE "HistoryObjectPurpose" DROP CONSTRAINT "HistoryObjectPurpose_governance_id_fkey";

-- DropTable
DROP TABLE "GovernanceAdministrator";

-- DropTable
DROP TABLE "HistoryGovernanceAdministrator";

-- DropTable
DROP TABLE "HistoryObjectPurpose";

-- CreateTable
CREATE TABLE "governance_administrator" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "governance_id" INTEGER NOT NULL,
    "profile" "GovernanceAdministratorProfile" NOT NULL,
    "name" TEXT NOT NULL,
    "cnpj" TEXT,
    "operation_date" TIMESTAMP(3) NOT NULL,
    "leave_date" TIMESTAMP(3),
    "term_start_date" TIMESTAMP(3),
    "term_end_date" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "governance_administrator_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "history_governance_administrator" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "governance_id" INTEGER NOT NULL,
    "profile" "GovernanceAdministratorProfile" NOT NULL,
    "name" TEXT NOT NULL,
    "cnpj" TEXT,
    "operation_date" TIMESTAMP(3) NOT NULL,
    "leave_date" TIMESTAMP(3),
    "term_start_date" TIMESTAMP(3),
    "term_end_date" TIMESTAMP(3),
    "version" INTEGER NOT NULL,
    "document_id" INTEGER,
    "operated_at" TIMESTAMP(3) NOT NULL,
    "edited_by" INTEGER,
    "edited_at" TIMESTAMP(3),
    "created_by" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "history_governance_administrator_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "history_object_purpose" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "governance_id" INTEGER NOT NULL,
    "object_purpose" TEXT NOT NULL,
    "object_purpose_at" TIMESTAMP(3) NOT NULL,
    "version" INTEGER NOT NULL,
    "document_id" INTEGER,
    "operated_at" TIMESTAMP(3) NOT NULL,
    "edited_by" INTEGER,
    "edited_at" TIMESTAMP(3),
    "created_by" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "history_object_purpose_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "governance_administrator_id_nav_key" ON "governance_administrator"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "history_governance_administrator_id_nav_key" ON "history_governance_administrator"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "history_object_purpose_id_nav_key" ON "history_object_purpose"("id_nav");

-- AddForeignKey
ALTER TABLE "governance_administrator" ADD CONSTRAINT "governance_administrator_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_governance_administrator" ADD CONSTRAINT "history_governance_administrator_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_governance_administrator" ADD CONSTRAINT "history_governance_administrator_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "documents"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_governance_administrator" ADD CONSTRAINT "history_governance_administrator_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_governance_administrator" ADD CONSTRAINT "history_governance_administrator_edited_by_fkey" FOREIGN KEY ("edited_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_object_purpose" ADD CONSTRAINT "history_object_purpose_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_object_purpose" ADD CONSTRAINT "history_object_purpose_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "documents"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_object_purpose" ADD CONSTRAINT "history_object_purpose_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_object_purpose" ADD CONSTRAINT "history_object_purpose_edited_by_fkey" FOREIGN KEY ("edited_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
