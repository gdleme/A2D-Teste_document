/*
  Warnings:

  - Made the column `task_id` on table `task_pendencies` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "task_pendencies" DROP CONSTRAINT "task_pendencies_task_id_fkey";

-- AlterTable
ALTER TABLE "task_pendencies" ALTER COLUMN "task_id" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "task_pendencies" ADD CONSTRAINT "task_pendencies_task_id_fkey" FOREIGN KEY ("task_id") REFERENCES "tasks"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
