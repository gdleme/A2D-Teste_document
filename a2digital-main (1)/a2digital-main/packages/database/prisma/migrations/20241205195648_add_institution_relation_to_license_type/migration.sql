-- CreateEnum
CREATE TYPE "LicenseTypeStatus" AS ENUM ('ACTIVE', 'EXPIRED');

-- CreateTable
CREATE TABLE "license_types" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "institution_id" INTEGER NOT NULL,
    "days_before_notification" INTEGER NOT NULL,
    "status" "LicenseTypeStatus" NOT NULL DEFAULT 'ACTIVE',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "license_types_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "license_types_id_nav_key" ON "license_types"("id_nav");

-- AddForeignKey
ALTER TABLE "license_types" ADD CONSTRAINT "license_types_institution_id_fkey" FOREIGN KEY ("institution_id") REFERENCES "institutions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
