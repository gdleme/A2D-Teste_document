/*
  Warnings:

  - Added the required column `governanceBranchId` to the `history_governance_branches` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "history_governance_branches" ADD COLUMN     "governanceBranchId" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "history_governance_branches" ADD CONSTRAINT "history_governance_branches_governanceBranchId_fkey" FOREIGN KEY ("governanceBranchId") REFERENCES "governance_branches"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
