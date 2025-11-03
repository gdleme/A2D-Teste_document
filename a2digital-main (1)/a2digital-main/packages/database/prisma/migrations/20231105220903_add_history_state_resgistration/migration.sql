-- CreateEnum
CREATE TYPE "StateRegistrationStatus" AS ENUM ('ACTIVE', 'CLOSED', 'SUSPENDED', 'NONE');

-- CreateTable
CREATE TABLE "history_state_registrations" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "governance_id" INTEGER NOT NULL,
    "state_registration" VARCHAR(255),
    "status" "StateRegistrationStatus" NOT NULL,
    "document_id" INTEGER,
    "version" INTEGER NOT NULL,
    "created_by" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "history_state_registrations_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "history_state_registrations_id_nav_key" ON "history_state_registrations"("id_nav");

-- AddForeignKey
ALTER TABLE "history_state_registrations" ADD CONSTRAINT "history_state_registrations_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_state_registrations" ADD CONSTRAINT "history_state_registrations_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "documents"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_state_registrations" ADD CONSTRAINT "history_state_registrations_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
