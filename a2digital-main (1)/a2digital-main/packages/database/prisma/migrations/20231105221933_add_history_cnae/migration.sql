-- CreateTable
CREATE TABLE "history_governance_cnaes" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "governance_id" INTEGER NOT NULL,
    "cnae_id" INTEGER NOT NULL,
    "document_id" INTEGER,
    "version" INTEGER NOT NULL,
    "created_by" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "history_governance_cnaes_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "history_governance_cnaes_id_nav_key" ON "history_governance_cnaes"("id_nav");

-- AddForeignKey
ALTER TABLE "history_governance_cnaes" ADD CONSTRAINT "history_governance_cnaes_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_governance_cnaes" ADD CONSTRAINT "history_governance_cnaes_cnae_id_fkey" FOREIGN KEY ("cnae_id") REFERENCES "cnaes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_governance_cnaes" ADD CONSTRAINT "history_governance_cnaes_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "documents"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_governance_cnaes" ADD CONSTRAINT "history_governance_cnaes_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
