/*
  Warnings:

  - You are about to drop the column `share_capital_type` on the `history_share_capitals` table. All the data in the column will be lost.
  - Added the required column `shareCapitalType` to the `history_share_capitals` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "history_share_capitals" DROP COLUMN "share_capital_type",
ADD COLUMN     "shareCapitalType" "ShareCapitalType" NOT NULL;
