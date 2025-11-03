-- DropForeignKey
ALTER TABLE "governances" DROP CONSTRAINT "governances_updated_by_fkey";

-- AlterTable
ALTER TABLE "governances" ALTER COLUMN "updated_by" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "governances" ADD CONSTRAINT "governances_updated_by_fkey" FOREIGN KEY ("updated_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
