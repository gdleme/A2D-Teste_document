/*
  Warnings:

  - You are about to drop the column `userId` on the `HistoryGovernanceAdministrator` table. All the data in the column will be lost.
  - You are about to drop the column `userId` on the `HistoryObjectPurpose` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "HistoryGovernanceAdministrator" DROP CONSTRAINT "HistoryGovernanceAdministrator_userId_fkey";

-- DropForeignKey
ALTER TABLE "HistoryObjectPurpose" DROP CONSTRAINT "HistoryObjectPurpose_userId_fkey";

-- AlterTable
ALTER TABLE "HistoryGovernanceAdministrator" DROP COLUMN "userId";

-- AlterTable
ALTER TABLE "HistoryObjectPurpose" DROP COLUMN "userId";
