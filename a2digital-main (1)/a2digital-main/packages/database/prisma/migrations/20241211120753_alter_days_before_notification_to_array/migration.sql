/*
  Warnings:

  - The `days_before_notification` column on the `license_types` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "license_types" DROP COLUMN "days_before_notification",
ADD COLUMN     "days_before_notification" INTEGER[];
