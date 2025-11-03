/*
  Warnings:

  - You are about to drop the `governance_branch` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "governance_branch" DROP CONSTRAINT "governance_branch_city_id_fkey";

-- DropForeignKey
ALTER TABLE "governance_branch" DROP CONSTRAINT "governance_branch_governance_id_fkey";

-- DropTable
DROP TABLE "governance_branch";

-- CreateTable
CREATE TABLE "governance_branches" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "governance_id" INTEGER NOT NULL,
    "cnpj" VARCHAR(255) NOT NULL,
    "nire" VARCHAR(255),
    "purpose" TEXT NOT NULL,
    "constitution_at" TIMESTAMP(3) NOT NULL,
    "registration_at" TIMESTAMP(3) NOT NULL,
    "dissolution_at" TIMESTAMP(3),
    "address" VARCHAR(255) NOT NULL,
    "zipcode" VARCHAR(255) NOT NULL,
    "city_id" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "governance_branches_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "history_company_types" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "governance_id" INTEGER NOT NULL,
    "company_type_id" INTEGER NOT NULL,
    "document_id" INTEGER,
    "version" INTEGER NOT NULL,
    "created_by" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "history_company_types_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "governance_branches_id_nav_key" ON "governance_branches"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "history_company_types_id_nav_key" ON "history_company_types"("id_nav");

-- AddForeignKey
ALTER TABLE "governances" ADD CONSTRAINT "governances_company_type_id_fkey" FOREIGN KEY ("company_type_id") REFERENCES "company_types"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "governance_branches" ADD CONSTRAINT "governance_branches_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "governance_branches" ADD CONSTRAINT "governance_branches_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "cities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_company_types" ADD CONSTRAINT "history_company_types_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_company_types" ADD CONSTRAINT "history_company_types_company_type_id_fkey" FOREIGN KEY ("company_type_id") REFERENCES "company_types"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_company_types" ADD CONSTRAINT "history_company_types_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "documents"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_company_types" ADD CONSTRAINT "history_company_types_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
