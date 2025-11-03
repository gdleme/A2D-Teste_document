/*
  Warnings:

  - You are about to drop the column `task_id` on the `billings` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "billings" DROP CONSTRAINT "billings_task_id_fkey";

-- AlterTable
ALTER TABLE "billings" DROP COLUMN "task_id";

-- AlterTable
ALTER TABLE "tasks" ADD COLUMN     "billing_id" INTEGER;

-- AddForeignKey
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_billing_id_fkey" FOREIGN KEY ("billing_id") REFERENCES "billings"("id") ON DELETE SET NULL ON UPDATE CASCADE;
