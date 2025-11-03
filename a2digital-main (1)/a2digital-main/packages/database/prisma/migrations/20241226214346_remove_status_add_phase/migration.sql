/*
  Warnings:

  - You are about to drop the column `status` on the `license_types` table. All the data in the column will be lost.
  - Added the required column `phase` to the `license_types` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "license_types" DROP COLUMN "status",
ADD COLUMN     "phase" VARCHAR(255) NOT NULL;

-- DropEnum
DROP TYPE "LicenseTypeStatus";
