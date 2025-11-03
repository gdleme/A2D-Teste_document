-- DropForeignKey
ALTER TABLE "governances" DROP CONSTRAINT "governances_city_id_fkey";

-- DropForeignKey
ALTER TABLE "governances" DROP CONSTRAINT "governances_cnpj_status_id_fkey";

-- DropForeignKey
ALTER TABLE "governances" DROP CONSTRAINT "governances_company_type_id_fkey";

-- AlterTable
ALTER TABLE "governances" ALTER COLUMN "cnpj_status_id" DROP NOT NULL,
ALTER COLUMN "company_type_id" DROP NOT NULL,
ALTER COLUMN "share_capital" DROP NOT NULL,
ALTER COLUMN "address" DROP NOT NULL,
ALTER COLUMN "zipcode" DROP NOT NULL,
ALTER COLUMN "city_id" DROP NOT NULL,
ALTER COLUMN "purpose" DROP NOT NULL,
ALTER COLUMN "purpose_at" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "governances" ADD CONSTRAINT "governances_cnpj_status_id_fkey" FOREIGN KEY ("cnpj_status_id") REFERENCES "cnpj_status"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "governances" ADD CONSTRAINT "governances_company_type_id_fkey" FOREIGN KEY ("company_type_id") REFERENCES "company_types"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "governances" ADD CONSTRAINT "governances_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "cities"("id") ON DELETE SET NULL ON UPDATE CASCADE;
