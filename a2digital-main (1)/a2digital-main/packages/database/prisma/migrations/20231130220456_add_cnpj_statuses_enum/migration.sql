/*
  Warnings:

  - Changed the type of `title` on the `cnpj_status` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "CnpjStatuses" AS ENUM ('NULL', 'ACTIVE', 'SUSPENDED', 'UNFIT', 'ACTIVE_AND_NON_REGULAR', 'DEACTIVATED');

-- AlterTable
ALTER TABLE "cnpj_status" DROP COLUMN "title",
ADD COLUMN     "title" "CnpjStatuses" NOT NULL;
