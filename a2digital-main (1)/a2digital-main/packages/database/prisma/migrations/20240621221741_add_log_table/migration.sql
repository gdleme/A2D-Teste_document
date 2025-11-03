-- CreateEnum
CREATE TYPE "LogEvents" AS ENUM ('LOGIN', 'PROJECT_VIEW');

-- CreateTable
CREATE TABLE "logs" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "user_id" INTEGER,
    "user_name" VARCHAR(255),
    "company_id" INTEGER,
    "company_name" VARCHAR(255),
    "event" "LogEvents",
    "project_id" INTEGER,
    "project_name" VARCHAR(255),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "logs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "logs_id_nav_key" ON "logs"("id_nav");
