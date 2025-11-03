-- CreateEnum
CREATE TYPE "Processings" AS ENUM ('PENDING', 'IN_PROGRESS', 'FINISHED', 'ERROR');

-- CreateTable
CREATE TABLE "leads" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "firstname" VARCHAR(255),
    "lastname" VARCHAR(255),
    "company" VARCHAR(255),
    "state" VARCHAR(255),
    "city" VARCHAR(255),
    "email" VARCHAR(255),
    "telephone" VARCHAR(255),
    "attachment" VARCHAR(255),
    "service_requested" VARCHAR(255),
    "proposal_requested" BOOLEAN NOT NULL DEFAULT false,
    "status" "Processings" NOT NULL DEFAULT 'PENDING',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "leads_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "leads_id_nav_key" ON "leads"("id_nav");
