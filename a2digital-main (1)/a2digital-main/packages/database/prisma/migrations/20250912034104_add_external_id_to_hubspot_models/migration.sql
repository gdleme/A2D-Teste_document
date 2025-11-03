/*
  Warnings:

  - You are about to drop the column `deal_id` on the `hubspot_deal_owners` table. All the data in the column will be lost.
  - You are about to drop the column `deal_id` on the `hubspot_deal_quotes` table. All the data in the column will be lost.
  - Added the required column `external_id` to the `hubspot_deal_owners` table without a default value. This is not possible if the table is not empty.
  - Added the required column `external_id` to the `hubspot_deal_quotes` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "hubspot_deal_owners" DROP COLUMN "deal_id",
ADD COLUMN     "external_id" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "hubspot_deal_quotes" DROP COLUMN "deal_id",
ADD COLUMN     "external_id" TEXT NOT NULL;
