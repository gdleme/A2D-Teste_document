/*
  Warnings:

  - You are about to drop the column `countryId` on the `history_addresses` table. All the data in the column will be lost.
  - You are about to drop the column `stateId` on the `history_addresses` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "history_addresses" DROP CONSTRAINT "history_addresses_countryId_fkey";

-- DropForeignKey
ALTER TABLE "history_addresses" DROP CONSTRAINT "history_addresses_stateId_fkey";

-- AlterTable
ALTER TABLE "history_addresses" DROP COLUMN "countryId",
DROP COLUMN "stateId";
