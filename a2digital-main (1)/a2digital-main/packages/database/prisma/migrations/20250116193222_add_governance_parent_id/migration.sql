/*
  Warnings:

  - Added the required column `governance_parent_id` to the `governances` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "governances" ADD COLUMN     "governance_parent_id" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "governances" ADD CONSTRAINT "governances_governance_parent_id_fkey" FOREIGN KEY ("governance_parent_id") REFERENCES "governances"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
