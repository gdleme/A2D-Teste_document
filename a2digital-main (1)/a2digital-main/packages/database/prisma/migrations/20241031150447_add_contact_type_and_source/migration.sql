-- CreateEnum
CREATE TYPE "Sources" AS ENUM ('OPTION', 'LEAD');

-- CreateEnum
CREATE TYPE "ContactMethod" AS ENUM ('PHONE', 'WHATSAPP');

-- AlterTable
ALTER TABLE "leads" ADD COLUMN     "contact_type" "ContactMethod",
ADD COLUMN     "source" "Sources";
