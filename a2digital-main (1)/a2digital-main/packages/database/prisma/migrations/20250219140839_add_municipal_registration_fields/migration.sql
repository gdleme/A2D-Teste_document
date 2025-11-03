-- AlterTable
ALTER TABLE "governances" ADD COLUMN     "is_active_municipal_registration" BOOLEAN DEFAULT false,
ADD COLUMN     "is_active_municipal_registration_at" TIMESTAMP(3);
