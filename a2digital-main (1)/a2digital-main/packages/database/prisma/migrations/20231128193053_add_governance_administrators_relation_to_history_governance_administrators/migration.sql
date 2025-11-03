/*
  Warnings:

  - Added the required column `administratorId` to the `history_governance_administrator` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "history_governance_administrator" ADD COLUMN     "administratorId" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "history_governance_administrator" ADD CONSTRAINT "history_governance_administrator_administratorId_fkey" FOREIGN KEY ("administratorId") REFERENCES "governance_administrator"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
