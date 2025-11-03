/*
  Warnings:

  - Made the column `document_id` on table `history_municipal_registrations` required. This step will fail if there are existing NULL values in that column.

*/
-- CreateEnum
CREATE TYPE "HubspotIntegrationStatus" AS ENUM ('PENDING', 'PROCESSING', 'COMPLETED', 'FAILED');


-- CreateTable
CREATE TABLE "hubspot_integrations" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "event_id" TEXT NOT NULL,
    "event_type" TEXT NOT NULL,
    "payload" JSONB NOT NULL,
    "status" "HubspotIntegrationStatus" NOT NULL,
    "error_message" TEXT,
    "processed_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "hubspot_integrations_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "hubspot_integrations_id_nav_key" ON "hubspot_integrations"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "hubspot_integrations_event_id_key" ON "hubspot_integrations"("event_id");
