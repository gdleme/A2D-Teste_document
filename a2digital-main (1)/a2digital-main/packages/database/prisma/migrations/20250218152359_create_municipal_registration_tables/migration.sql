-- CreateTable
CREATE TABLE "history_municipal_registrations" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "municipal_registration" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "counter_data" TEXT,
    "contact" TEXT,
    "governance_id" INTEGER NOT NULL,
    "document_id" INTEGER,
    "version" INTEGER NOT NULL,
    "created_by" INTEGER NOT NULL,
    "edited_at" TIMESTAMP(3),
    "edited_by" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "history_municipal_registrations_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "history_municipal_registrations_id_nav_key" ON "history_municipal_registrations"("id_nav");

-- AddForeignKey
ALTER TABLE "history_municipal_registrations" ADD CONSTRAINT "history_municipal_registrations_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "documents"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_municipal_registrations" ADD CONSTRAINT "history_municipal_registrations_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_municipal_registrations" ADD CONSTRAINT "history_municipal_registrations_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_municipal_registrations" ADD CONSTRAINT "history_municipal_registrations_edited_by_fkey" FOREIGN KEY ("edited_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
