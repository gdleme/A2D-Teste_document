/*
  Warnings:

  - You are about to drop the column `target_id` on the `notifications` table. All the data in the column will be lost.
  - Added the required column `destination` to the `notifications` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "notifications" DROP CONSTRAINT "notifications_target_id_fkey";

-- AlterTable
ALTER TABLE "notifications" DROP COLUMN "target_id",
ADD COLUMN     "destination" VARCHAR(255) NOT NULL,
ADD COLUMN     "sent" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "viewed" BOOLEAN NOT NULL DEFAULT false;
