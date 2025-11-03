-- CreateTable
CREATE TABLE "history_governance_branches" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "governance_id" INTEGER NOT NULL,
    "cnpj" VARCHAR(255) NOT NULL,
    "nire" VARCHAR(255),
    "purpose" TEXT NOT NULL,
    "constitution_at" TIMESTAMP(3) NOT NULL,
    "registration_at" TIMESTAMP(3) NOT NULL,
    "dissolution_at" TIMESTAMP(3),
    "address" VARCHAR(255) NOT NULL,
    "zipcode" VARCHAR(255) NOT NULL,
    "city_id" INTEGER NOT NULL,
    "document_id" INTEGER,
    "version" INTEGER NOT NULL,
    "created_by" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "history_governance_branches_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "history_governance_branches_id_nav_key" ON "history_governance_branches"("id_nav");

-- AddForeignKey
ALTER TABLE "history_governance_branches" ADD CONSTRAINT "history_governance_branches_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_governance_branches" ADD CONSTRAINT "history_governance_branches_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "cities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_governance_branches" ADD CONSTRAINT "history_governance_branches_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "documents"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "history_governance_branches" ADD CONSTRAINT "history_governance_branches_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
