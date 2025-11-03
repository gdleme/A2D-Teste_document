/*
  Warnings:

  - Changed the type of `object_purpose_at` on the `HistoryObjectPurpose` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "ProjectStatus" ADD VALUE 'CANCELED';
ALTER TYPE "ProjectStatus" ADD VALUE 'SUSPENDED';

-- AlterTable
ALTER TABLE "HistoryObjectPurpose" DROP COLUMN "object_purpose_at",
ADD COLUMN     "object_purpose_at" TIMESTAMP(3) NOT NULL;
