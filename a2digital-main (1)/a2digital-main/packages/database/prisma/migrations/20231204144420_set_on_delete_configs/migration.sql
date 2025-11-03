-- DropForeignKey
ALTER TABLE "history_addresses" DROP CONSTRAINT "history_addresses_city_id_fkey";

-- DropForeignKey
ALTER TABLE "history_cnpj_status" DROP CONSTRAINT "history_cnpj_status_cnpj_status_id_fkey";

-- DropForeignKey
ALTER TABLE "history_company_types" DROP CONSTRAINT "history_company_types_company_type_id_fkey";

-- DropForeignKey
ALTER TABLE "history_company_types" DROP CONSTRAINT "history_company_types_governance_id_fkey";

-- DropForeignKey
ALTER TABLE "history_governance_administrator" DROP CONSTRAINT "history_governance_administrator_administratorId_fkey";

-- DropForeignKey
ALTER TABLE "history_governance_administrator" DROP CONSTRAINT "history_governance_administrator_governance_id_fkey";

-- DropForeignKey
ALTER TABLE "history_governance_branches" DROP CONSTRAINT "history_governance_branches_city_id_fkey";

-- DropForeignKey
ALTER TABLE "history_governance_licenses" DROP CONSTRAINT "history_governance_licenses_license_id_fkey";

-- DropForeignKey
ALTER TABLE "history_share_capitals" DROP CONSTRAINT "history_share_capitals_governance_id_fkey";

-- AddForeignKey
ALTER TABLE "history_cnpj_status" ADD CONSTRAINT "history_cnpj_status_cnpj_status_id_fkey" FOREIGN KEY ("cnpj_status_id") REFERENCES "cnpj_status"("id") ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_company_types" ADD CONSTRAINT "history_company_types_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_company_types" ADD CONSTRAINT "history_company_types_company_type_id_fkey" FOREIGN KEY ("company_type_id") REFERENCES "company_types"("id") ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_share_capitals" ADD CONSTRAINT "history_share_capitals_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_addresses" ADD CONSTRAINT "history_addresses_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "cities"("id") ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_governance_licenses" ADD CONSTRAINT "history_governance_licenses_license_id_fkey" FOREIGN KEY ("license_id") REFERENCES "licenses"("id") ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_governance_branches" ADD CONSTRAINT "history_governance_branches_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "cities"("id") ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_governance_administrator" ADD CONSTRAINT "history_governance_administrator_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_governance_administrator" ADD CONSTRAINT "history_governance_administrator_administratorId_fkey" FOREIGN KEY ("administratorId") REFERENCES "governance_administrator"("id") ON DELETE NO ACTION ON UPDATE CASCADE;
