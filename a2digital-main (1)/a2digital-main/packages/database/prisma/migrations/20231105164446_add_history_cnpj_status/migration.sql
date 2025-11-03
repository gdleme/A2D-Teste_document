/*
  Warnings:

  - You are about to drop the `history_legal_name` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "history_legal_name" DROP CONSTRAINT "history_legal_name_created_by_fkey";

-- DropForeignKey
ALTER TABLE "history_legal_name" DROP CONSTRAINT "history_legal_name_document_id_fkey";

-- DropForeignKey
ALTER TABLE "history_legal_name" DROP CONSTRAINT "history_legal_name_governance_id_fkey";

-- DropTable
DROP TABLE "history_legal_name";

-- CreateTable
CREATE TABLE "history_legal_names" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "governance_id" INTEGER NOT NULL,
    "legal_name" VARCHAR(255) NOT NULL,
    "document_id" INTEGER,
    "version" INTEGER NOT NULL,
    "created_by" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "history_legal_names_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "history_cnpj_status" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "governance_id" INTEGER NOT NULL,
    "cnpj_status_id" INTEGER NOT NULL,
    "document_id" INTEGER,
    "version" INTEGER NOT NULL,
    "created_by" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "history_cnpj_status_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "history_legal_names_id_nav_key" ON "history_legal_names"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "history_cnpj_status_id_nav_key" ON "history_cnpj_status"("id_nav");

-- AddForeignKey
ALTER TABLE "history_legal_names" ADD CONSTRAINT "history_legal_names_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_legal_names" ADD CONSTRAINT "history_legal_names_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "documents"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_legal_names" ADD CONSTRAINT "history_legal_names_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_cnpj_status" ADD CONSTRAINT "history_cnpj_status_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_cnpj_status" ADD CONSTRAINT "history_cnpj_status_cnpj_status_id_fkey" FOREIGN KEY ("cnpj_status_id") REFERENCES "cnpj_status"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_cnpj_status" ADD CONSTRAINT "history_cnpj_status_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "documents"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_cnpj_status" ADD CONSTRAINT "history_cnpj_status_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
