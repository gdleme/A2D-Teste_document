-- AlterTable
ALTER TABLE "leads" ADD COLUMN     "cnpj" VARCHAR(255),
ADD COLUMN     "kit_requested" VARCHAR(255),
ADD COLUMN     "proposal_number" INTEGER DEFAULT 0;
