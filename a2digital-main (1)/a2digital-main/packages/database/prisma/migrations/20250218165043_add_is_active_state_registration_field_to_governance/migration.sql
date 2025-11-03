-- AlterTable
ALTER TABLE "governances" ADD COLUMN     "is_active_state_registration" BOOLEAN DEFAULT false,
ADD COLUMN     "is_active_state_registration_at" TIMESTAMP(3);
