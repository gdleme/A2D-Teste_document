/*
  Warnings:

  - You are about to drop the column `description` on the `documents` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `documents` table. All the data in the column will be lost.
  - You are about to drop the column `url` on the `task_documents` table. All the data in the column will be lost.
  - Added the required column `url` to the `documents` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "GovernanceAdministratorProfile" AS ENUM ('PARTNER', 'ADMINISTRATIVE_DIRECTOR', 'DIRECTOR');

-- AlterTable
ALTER TABLE "documents" DROP COLUMN "description",
DROP COLUMN "title",
ADD COLUMN     "url" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "task_documents" DROP COLUMN "url";

-- CreateTable
CREATE TABLE "GovernanceAdministrator" (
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

    CONSTRAINT "GovernanceAdministrator_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HistoryGovernanceAdministrator" (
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
    "created_by" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "HistoryGovernanceAdministrator_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "GovernanceAdministrator_id_nav_key" ON "GovernanceAdministrator"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "HistoryGovernanceAdministrator_id_nav_key" ON "HistoryGovernanceAdministrator"("id_nav");
