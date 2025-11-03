/*
  Warnings:

  - Made the column `address` on table `governances` required. This step will fail if there are existing NULL values in that column.
  - Made the column `zipcode` on table `governances` required. This step will fail if there are existing NULL values in that column.
  - Made the column `city_id` on table `governances` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "governance_administrator" DROP CONSTRAINT "governance_administrator_governance_id_fkey";

-- DropForeignKey
ALTER TABLE "governance_branches" DROP CONSTRAINT "governance_branches_governance_id_fkey";

-- DropForeignKey
ALTER TABLE "governance_cnaes" DROP CONSTRAINT "governance_cnaes_cnae_id_fkey";

-- DropForeignKey
ALTER TABLE "governance_cnaes" DROP CONSTRAINT "governance_cnaes_governance_id_fkey";

-- DropForeignKey
ALTER TABLE "governance_licenses" DROP CONSTRAINT "governance_licenses_governance_id_fkey";

-- DropForeignKey
ALTER TABLE "governance_licenses" DROP CONSTRAINT "governance_licenses_license_id_fkey";

-- DropForeignKey
ALTER TABLE "governances" DROP CONSTRAINT "governances_city_id_fkey";

-- DropForeignKey
ALTER TABLE "history_addresses" DROP CONSTRAINT "history_addresses_governance_id_fkey";

-- DropForeignKey
ALTER TABLE "history_cnpj_status" DROP CONSTRAINT "history_cnpj_status_governance_id_fkey";

-- DropForeignKey
ALTER TABLE "history_governance_branches" DROP CONSTRAINT "history_governance_branches_governance_id_fkey";

-- DropForeignKey
ALTER TABLE "history_governance_cnaes" DROP CONSTRAINT "history_governance_cnaes_cnae_id_fkey";

-- DropForeignKey
ALTER TABLE "history_governance_cnaes" DROP CONSTRAINT "history_governance_cnaes_governance_id_fkey";

-- DropForeignKey
ALTER TABLE "history_governance_licenses" DROP CONSTRAINT "history_governance_licenses_governance_id_fkey";

-- DropForeignKey
ALTER TABLE "history_governance_licenses" DROP CONSTRAINT "history_governance_licenses_license_id_fkey";

-- DropForeignKey
ALTER TABLE "history_legal_names" DROP CONSTRAINT "history_legal_names_governance_id_fkey";

-- DropForeignKey
ALTER TABLE "history_nires" DROP CONSTRAINT "history_nires_governance_id_fkey";

-- DropForeignKey
ALTER TABLE "history_object_purpose" DROP CONSTRAINT "history_object_purpose_governance_id_fkey";

-- DropForeignKey
ALTER TABLE "history_state_registrations" DROP CONSTRAINT "history_state_registrations_governance_id_fkey";

-- AddForeignKey
ALTER TABLE "governances" ADD CONSTRAINT "governances_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "cities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "governance_cnaes" ADD CONSTRAINT "governance_cnaes_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "governance_cnaes" ADD CONSTRAINT "governance_cnaes_cnae_id_fkey" FOREIGN KEY ("cnae_id") REFERENCES "cnaes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "governance_licenses" ADD CONSTRAINT "governance_licenses_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "governance_licenses" ADD CONSTRAINT "governance_licenses_license_id_fkey" FOREIGN KEY ("license_id") REFERENCES "licenses"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "governance_branches" ADD CONSTRAINT "governance_branches_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_legal_names" ADD CONSTRAINT "history_legal_names_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_cnpj_status" ADD CONSTRAINT "history_cnpj_status_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_addresses" ADD CONSTRAINT "history_addresses_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_state_registrations" ADD CONSTRAINT "history_state_registrations_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_nires" ADD CONSTRAINT "history_nires_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_governance_cnaes" ADD CONSTRAINT "history_governance_cnaes_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_governance_cnaes" ADD CONSTRAINT "history_governance_cnaes_cnae_id_fkey" FOREIGN KEY ("cnae_id") REFERENCES "cnaes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_governance_licenses" ADD CONSTRAINT "history_governance_licenses_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_governance_licenses" ADD CONSTRAINT "history_governance_licenses_license_id_fkey" FOREIGN KEY ("license_id") REFERENCES "licenses"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_governance_branches" ADD CONSTRAINT "history_governance_branches_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "governance_administrator" ADD CONSTRAINT "governance_administrator_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_object_purpose" ADD CONSTRAINT "history_object_purpose_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE CASCADE ON UPDATE CASCADE;
