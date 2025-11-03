-- AlterTable
ALTER TABLE "governance_licenses" ALTER COLUMN "issued_at" DROP NOT NULL,
ALTER COLUMN "expired_at" DROP NOT NULL;

-- AlterTable
ALTER TABLE "history_governance_licenses" ADD COLUMN     "status" TEXT,
ALTER COLUMN "expired_at" DROP NOT NULL;
