-- AlterTable
ALTER TABLE "tasks" ADD COLUMN     "status" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "title" VARCHAR(255);
