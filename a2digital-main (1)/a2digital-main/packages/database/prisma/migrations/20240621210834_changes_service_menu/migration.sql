/*
  Warnings:

  - You are about to drop the column `service_id` on the `orders` table. All the data in the column will be lost.
  - You are about to drop the column `service_id` on the `service_items` table. All the data in the column will be lost.
  - You are about to drop the column `external_id` on the `services` table. All the data in the column will be lost.
  - Added the required column `kit_id` to the `orders` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "orders" DROP CONSTRAINT "orders_service_id_fkey";

-- DropForeignKey
ALTER TABLE "service_items" DROP CONSTRAINT "service_items_service_id_fkey";

-- AlterTable
ALTER TABLE "orders" DROP COLUMN "service_id",
ADD COLUMN     "kit_id" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "service_items" DROP COLUMN "service_id",
ADD COLUMN     "area_id" INTEGER,
ADD COLUMN     "description" TEXT,
ADD COLUMN     "institution_id" INTEGER,
ADD COLUMN     "sku" VARCHAR(255);

-- AlterTable
ALTER TABLE "services" DROP COLUMN "external_id",
ADD COLUMN     "description" TEXT;

-- CreateTable
CREATE TABLE "areas" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "areas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "kit_service_items" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "kit_id" INTEGER NOT NULL,
    "service_id" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "kit_service_items_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "areas_id_nav_key" ON "areas"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "kit_service_items_id_nav_key" ON "kit_service_items"("id_nav");

-- AddForeignKey
ALTER TABLE "kit_service_items" ADD CONSTRAINT "kit_service_items_kit_id_fkey" FOREIGN KEY ("kit_id") REFERENCES "services"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "kit_service_items" ADD CONSTRAINT "kit_service_items_service_id_fkey" FOREIGN KEY ("service_id") REFERENCES "service_items"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "service_items" ADD CONSTRAINT "service_items_area_id_fkey" FOREIGN KEY ("area_id") REFERENCES "areas"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "service_items" ADD CONSTRAINT "service_items_institution_id_fkey" FOREIGN KEY ("institution_id") REFERENCES "institutions"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orders" ADD CONSTRAINT "orders_kit_id_fkey" FOREIGN KEY ("kit_id") REFERENCES "services"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
