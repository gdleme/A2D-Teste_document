/*
  Warnings:

  - Added the required column `operated_at` to the `HistoryGovernanceAdministrator` table without a default value. This is not possible if the table is not empty.
  - Added the required column `operated_at` to the `history_addresses` table without a default value. This is not possible if the table is not empty.
  - Added the required column `operated_at` to the `history_cnpj_status` table without a default value. This is not possible if the table is not empty.
  - Added the required column `operated_at` to the `history_company_types` table without a default value. This is not possible if the table is not empty.
  - Added the required column `operated_at` to the `history_governance_branches` table without a default value. This is not possible if the table is not empty.
  - Added the required column `operated_at` to the `history_governance_cnaes` table without a default value. This is not possible if the table is not empty.
  - Added the required column `operated_at` to the `history_governance_licenses` table without a default value. This is not possible if the table is not empty.
  - Added the required column `operated_at` to the `history_legal_names` table without a default value. This is not possible if the table is not empty.
  - Added the required column `operated_at` to the `history_nires` table without a default value. This is not possible if the table is not empty.
  - Added the required column `operated_at` to the `history_share_capitals` table without a default value. This is not possible if the table is not empty.
  - Added the required column `operated_at` to the `history_state_registrations` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "HistoryGovernanceAdministrator" ADD COLUMN     "operated_at" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "history_addresses" ADD COLUMN     "operated_at" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "history_cnpj_status" ADD COLUMN     "operated_at" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "history_company_types" ADD COLUMN     "operated_at" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "history_governance_branches" ADD COLUMN     "operated_at" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "history_governance_cnaes" ADD COLUMN     "operated_at" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "history_governance_licenses" ADD COLUMN     "operated_at" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "history_legal_names" ADD COLUMN     "operated_at" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "history_nires" ADD COLUMN     "operated_at" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "history_share_capitals" ADD COLUMN     "operated_at" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "history_state_registrations" ADD COLUMN     "operated_at" TIMESTAMP(3) NOT NULL;
