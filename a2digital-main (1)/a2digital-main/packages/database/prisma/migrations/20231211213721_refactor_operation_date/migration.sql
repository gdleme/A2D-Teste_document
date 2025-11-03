/*
  Warnings:

  - You are about to drop the column `operation_date` on the `governance_administrator` table. All the data in the column will be lost.
  - You are about to drop the column `operation_date` on the `history_governance_administrator` table. All the data in the column will be lost.
  - Added the required column `operated_at` to the `governance_administrator` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "governance_administrator" DROP COLUMN "operation_date",
ADD COLUMN     "operated_at" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "history_governance_administrator" DROP COLUMN "operation_date";
