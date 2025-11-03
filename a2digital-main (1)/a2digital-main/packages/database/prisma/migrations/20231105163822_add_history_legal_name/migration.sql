-- CreateTable
CREATE TABLE "history_legal_name" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "governance_id" INTEGER NOT NULL,
    "legal_name" VARCHAR(255) NOT NULL,
    "document_id" INTEGER NOT NULL,
    "version" INTEGER NOT NULL,
    "created_by" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "history_legal_name_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "history_legal_name_id_nav_key" ON "history_legal_name"("id_nav");

-- AddForeignKey
ALTER TABLE "history_legal_name" ADD CONSTRAINT "history_legal_name_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_legal_name" ADD CONSTRAINT "history_legal_name_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "documents"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_legal_name" ADD CONSTRAINT "history_legal_name_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
