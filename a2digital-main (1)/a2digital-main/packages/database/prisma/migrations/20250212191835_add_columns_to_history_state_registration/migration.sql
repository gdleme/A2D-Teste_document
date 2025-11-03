-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "StateRegistrationStatus" ADD VALUE 'INACTIVE';
ALTER TYPE "StateRegistrationStatus" ADD VALUE 'DOWNLOADED';

-- AlterTable
ALTER TABLE "history_state_registrations" ADD COLUMN     "company_size" VARCHAR(255),
ADD COLUMN     "main_economic_activity" VARCHAR(255),
ADD COLUMN     "registration_status_at" TIMESTAMP(3),
ADD COLUMN     "state_registration_type" VARCHAR(255),
ADD COLUMN     "tax_regime" VARCHAR(255);
