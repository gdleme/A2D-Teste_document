-- CreateTable
CREATE TABLE "governance_cnaes" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "governance_id" INTEGER NOT NULL,
    "cnae_id" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "governance_cnaes_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "governance_cnaes_id_nav_key" ON "governance_cnaes"("id_nav");

-- AddForeignKey
ALTER TABLE "governance_cnaes" ADD CONSTRAINT "governance_cnaes_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "governance_cnaes" ADD CONSTRAINT "governance_cnaes_cnae_id_fkey" FOREIGN KEY ("cnae_id") REFERENCES "cnaes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
