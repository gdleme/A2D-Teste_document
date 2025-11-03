-- CreateTable
CREATE TABLE "governances" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "cnpj" VARCHAR(255) NOT NULL,
    "owner_id" INTEGER NOT NULL,
    "legal_name" VARCHAR(255) NOT NULL,
    "cnpj_status_id" INTEGER NOT NULL,
    "company_type_id" INTEGER NOT NULL,
    "share_capital" DOUBLE PRECISION NOT NULL,
    "stocks" INTEGER,
    "holded_stock" INTEGER,
    "address" VARCHAR(255) NOT NULL,
    "zipcode" VARCHAR(255) NOT NULL,
    "city_id" INTEGER NOT NULL,
    "constitution_at" TIMESTAMP(3) NOT NULL,
    "registration_at" TIMESTAMP(3) NOT NULL,
    "dissolution_at" TIMESTAMP(3),
    "state_registration" VARCHAR(255),
    "nire" VARCHAR(255),
    "purpose" VARCHAR(255) NOT NULL,
    "purpose_at" TIMESTAMP(3) NOT NULL,
    "created_by" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_by" INTEGER NOT NULL,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "governances_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "governances_id_nav_key" ON "governances"("id_nav");

-- AddForeignKey
ALTER TABLE "governances" ADD CONSTRAINT "governances_cnpj_status_id_fkey" FOREIGN KEY ("cnpj_status_id") REFERENCES "cnpj_status"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "governances" ADD CONSTRAINT "governances_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "companies"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "governances" ADD CONSTRAINT "governances_city_id_fkey" FOREIGN KEY ("city_id") REFERENCES "cities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "governances" ADD CONSTRAINT "governances_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "governances" ADD CONSTRAINT "governances_updated_by_fkey" FOREIGN KEY ("updated_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
