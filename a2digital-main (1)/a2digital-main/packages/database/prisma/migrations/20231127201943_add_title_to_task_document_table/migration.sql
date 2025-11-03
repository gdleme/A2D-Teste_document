/*
  Warnings:

  - Made the column `address` on table `governances` required. This step will fail if there are existing NULL values in that column.
  - Made the column `zipcode` on table `governances` required. This step will fail if there are existing NULL values in that column.
  - Made the column `city_id` on table `governances` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `title` to the `task_documents` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "governances" DROP CONSTRAINT "governances_city_id_fkey";

-- DropForeignKey
ALTER TABLE "task_documents" DROP CONSTRAINT "task_documents_document_id_fkey";

-- AlterTable
ALTER TABLE "governances" ALTER COLUMN "address" SET NOT NULL,
ALTER COLUMN "zipcode" SET NOT NULL,
ALTER COLUMN "city_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "task_documents" ADD COLUMN     "title" VARCHAR(255) NOT NULL,
ALTER COLUMN "document_id" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "task_documents" ADD CONSTRAINT "task_documents_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "documents"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "governances" ADD CONSTRAINT "governances_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "cities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
