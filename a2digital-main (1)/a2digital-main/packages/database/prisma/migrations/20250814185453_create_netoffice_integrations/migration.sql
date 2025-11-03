-- CreateEnum
CREATE TYPE "NetOfficeIntegrationStatus" AS ENUM ('PENDING', 'PROCESSING', 'COMPLETED', 'FAILED');

-- CreateTable
CREATE TABLE "netoffice_integrations" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "event_id" TEXT NOT NULL,
    "event_type" TEXT NOT NULL,
    "method" TEXT NOT NULL,
    "payload" JSONB NOT NULL,
    "status" "NetOfficeIntegrationStatus" NOT NULL,
    "error_message" TEXT,
    "processed_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "netoffice_integrations_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "netoffice_integrations_id_nav_key" ON "netoffice_integrations"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "netoffice_integrations_event_id_method_key" ON "netoffice_integrations"("event_id", "method");
