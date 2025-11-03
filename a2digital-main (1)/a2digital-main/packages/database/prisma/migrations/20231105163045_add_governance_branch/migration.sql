-- CreateTable
CREATE TABLE "governance_branch" (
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
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "governance_branch_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "governance_branch_id_nav_key" ON "governance_branch"("id_nav");

-- AddForeignKey
ALTER TABLE "governance_branch" ADD CONSTRAINT "governance_branch_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "governance_branch" ADD CONSTRAINT "governance_branch_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "cities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
