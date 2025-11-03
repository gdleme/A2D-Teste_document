/*
  Warnings:

  - You are about to drop the column `method` on the `netoffice_integrations` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[event_id]` on the table `netoffice_integrations` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "netoffice_integrations_event_id_method_key";

-- AlterTable
ALTER TABLE "netoffice_integrations" DROP COLUMN "method";

-- CreateIndex
CREATE UNIQUE INDEX "netoffice_integrations_event_id_key" ON "netoffice_integrations"("event_id");
