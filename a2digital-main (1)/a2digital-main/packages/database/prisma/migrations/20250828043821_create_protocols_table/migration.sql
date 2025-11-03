/*
  Warnings:

  - You are about to drop the column `external_id` on the `task_pendencies` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "task_pendencies_external_id_key";

-- AlterTable
ALTER TABLE "task_pendencies" DROP COLUMN "external_id",
ADD COLUMN     "external_build_184_id" TEXT,
ADD COLUMN     "external_build_87_id" TEXT,
ADD COLUMN     "protocol_id" INTEGER,
ADD COLUMN     "status" TEXT,
ALTER COLUMN "title" DROP NOT NULL,
ALTER COLUMN "issue_at" DROP NOT NULL;

-- CreateTable
CREATE TABLE "protocols" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "code" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "protocols_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "protocols_id_nav_key" ON "protocols"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "protocols_code_key" ON "protocols"("code");

-- AddForeignKey
ALTER TABLE "task_pendencies" ADD CONSTRAINT "task_pendencies_protocol_id_fkey" FOREIGN KEY ("protocol_id") REFERENCES "protocols"("id") ON DELETE SET NULL ON UPDATE CASCADE;
