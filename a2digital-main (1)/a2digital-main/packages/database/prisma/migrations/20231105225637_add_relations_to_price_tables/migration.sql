-- AlterTable
ALTER TABLE "order_item_cost_prices" ADD COLUMN     "city_id" INTEGER,
ADD COLUMN     "state_id" INTEGER;

-- AlterTable
ALTER TABLE "order_item_prices" ADD COLUMN     "city_id" INTEGER,
ADD COLUMN     "state_id" INTEGER;

-- AddForeignKey
ALTER TABLE "order_item_prices" ADD CONSTRAINT "order_item_prices_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "cities"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_item_prices" ADD CONSTRAINT "order_item_prices_state_id_fkey" FOREIGN KEY ("state_id") REFERENCES "states"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_item_cost_prices" ADD CONSTRAINT "order_item_cost_prices_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "cities"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_item_cost_prices" ADD CONSTRAINT "order_item_cost_prices_state_id_fkey" FOREIGN KEY ("state_id") REFERENCES "states"("id") ON DELETE SET NULL ON UPDATE CASCADE;
