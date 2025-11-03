-- DropForeignKey
ALTER TABLE "governances" DROP CONSTRAINT "governances_governance_parent_id_fkey";

-- AlterTable
ALTER TABLE "governances" ALTER COLUMN "governance_parent_id" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "governances" ADD CONSTRAINT "governances_governance_parent_id_fkey" FOREIGN KEY ("governance_parent_id") REFERENCES "governances"("id") ON DELETE SET NULL ON UPDATE CASCADE;
