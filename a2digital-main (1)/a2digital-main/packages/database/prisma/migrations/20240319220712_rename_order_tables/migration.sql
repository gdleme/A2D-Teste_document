/*
  Warnings:

  - You are about to drop the `order_item_cost_prices` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `order_item_costs` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `order_item_documents` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `order_item_prices` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `order_items` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `orders` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "order_item_cost_prices" DROP CONSTRAINT "order_item_cost_prices_city_id_fkey";

-- DropForeignKey
ALTER TABLE "order_item_cost_prices" DROP CONSTRAINT "order_item_cost_prices_order_item_costs_id_fkey";

-- DropForeignKey
ALTER TABLE "order_item_cost_prices" DROP CONSTRAINT "order_item_cost_prices_price_table_id_fkey";

-- DropForeignKey
ALTER TABLE "order_item_cost_prices" DROP CONSTRAINT "order_item_cost_prices_state_id_fkey";

-- DropForeignKey
ALTER TABLE "order_item_costs" DROP CONSTRAINT "order_item_costs_order_item_id_fkey";

-- DropForeignKey
ALTER TABLE "order_item_documents" DROP CONSTRAINT "order_item_documents_document_id_fkey";

-- DropForeignKey
ALTER TABLE "order_item_documents" DROP CONSTRAINT "order_item_documents_order_item_id_fkey";

-- DropForeignKey
ALTER TABLE "order_item_prices" DROP CONSTRAINT "order_item_prices_city_id_fkey";

-- DropForeignKey
ALTER TABLE "order_item_prices" DROP CONSTRAINT "order_item_prices_order_item_id_fkey";

-- DropForeignKey
ALTER TABLE "order_item_prices" DROP CONSTRAINT "order_item_prices_price_table_id_fkey";

-- DropForeignKey
ALTER TABLE "order_item_prices" DROP CONSTRAINT "order_item_prices_state_id_fkey";

-- DropForeignKey
ALTER TABLE "order_items" DROP CONSTRAINT "order_items_order_id_fkey";

-- DropTable
DROP TABLE "order_item_cost_prices";

-- DropTable
DROP TABLE "order_item_costs";

-- DropTable
DROP TABLE "order_item_documents";

-- DropTable
DROP TABLE "order_item_prices";

-- DropTable
DROP TABLE "order_items";

-- DropTable
DROP TABLE "orders";

-- CreateTable
CREATE TABLE "services" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "external_id" VARCHAR(255),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "services_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "service_items" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "service_id" INTEGER NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "external_id" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "service_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "service_item_documents" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "service_item_id" INTEGER NOT NULL,
    "document_id" INTEGER NOT NULL,
    "url" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "service_item_documents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "service_item_costs" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "service_item_id" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "external_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "service_item_costs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "service_item_prices" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "service_item_id" INTEGER NOT NULL,
    "price_table_id" INTEGER NOT NULL,
    "city_id" INTEGER,
    "state_id" INTEGER,
    "price" DOUBLE PRECISION NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "service_item_prices_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "service_item_cost_prices" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "service_item_costs_id" INTEGER NOT NULL,
    "price_table_id" INTEGER NOT NULL,
    "city_id" INTEGER,
    "state_id" INTEGER,
    "price" DOUBLE PRECISION NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "service_item_cost_prices_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "services_id_nav_key" ON "services"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "service_items_id_nav_key" ON "service_items"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "service_item_documents_id_nav_key" ON "service_item_documents"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "service_item_costs_id_nav_key" ON "service_item_costs"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "service_item_prices_id_nav_key" ON "service_item_prices"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "service_item_cost_prices_id_nav_key" ON "service_item_cost_prices"("id_nav");

-- AddForeignKey
ALTER TABLE "service_items" ADD CONSTRAINT "service_items_service_id_fkey" FOREIGN KEY ("service_id") REFERENCES "services"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "service_item_documents" ADD CONSTRAINT "service_item_documents_service_item_id_fkey" FOREIGN KEY ("service_item_id") REFERENCES "service_items"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "service_item_documents" ADD CONSTRAINT "service_item_documents_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "documents"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "service_item_costs" ADD CONSTRAINT "service_item_costs_service_item_id_fkey" FOREIGN KEY ("service_item_id") REFERENCES "service_items"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "service_item_prices" ADD CONSTRAINT "service_item_prices_service_item_id_fkey" FOREIGN KEY ("service_item_id") REFERENCES "service_items"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "service_item_prices" ADD CONSTRAINT "service_item_prices_price_table_id_fkey" FOREIGN KEY ("price_table_id") REFERENCES "price_tables"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "service_item_prices" ADD CONSTRAINT "service_item_prices_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "cities"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "service_item_prices" ADD CONSTRAINT "service_item_prices_state_id_fkey" FOREIGN KEY ("state_id") REFERENCES "states"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "service_item_cost_prices" ADD CONSTRAINT "service_item_cost_prices_service_item_costs_id_fkey" FOREIGN KEY ("service_item_costs_id") REFERENCES "service_item_costs"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "service_item_cost_prices" ADD CONSTRAINT "service_item_cost_prices_price_table_id_fkey" FOREIGN KEY ("price_table_id") REFERENCES "price_tables"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "service_item_cost_prices" ADD CONSTRAINT "service_item_cost_prices_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "cities"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "service_item_cost_prices" ADD CONSTRAINT "service_item_cost_prices_state_id_fkey" FOREIGN KEY ("state_id") REFERENCES "states"("id") ON DELETE SET NULL ON UPDATE CASCADE;
