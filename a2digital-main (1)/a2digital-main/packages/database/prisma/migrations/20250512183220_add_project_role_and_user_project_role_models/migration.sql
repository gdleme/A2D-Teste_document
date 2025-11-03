/*
  Warnings:

  - Made the column `document_id` on table `history_municipal_registrations` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "governance_licenses" DROP CONSTRAINT "governance_licenses_license_id_fkey";

-- AlterTable
ALTER TABLE "history_municipal_registrations" ALTER COLUMN "municipal_registration" DROP NOT NULL,
ALTER COLUMN "status" DROP NOT NULL,
ALTER COLUMN "document_id" SET NOT NULL,
ALTER COLUMN "version" DROP NOT NULL;

-- CreateTable
CREATE TABLE "project_roles" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "project_roles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_project_roles" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "user_id" INTEGER NOT NULL,
    "project_id" INTEGER NOT NULL,
    "role_id" INTEGER NOT NULL,

    CONSTRAINT "user_project_roles_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "project_roles_id_nav_key" ON "project_roles"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "user_project_roles_id_nav_key" ON "user_project_roles"("id_nav");

-- AddForeignKey
ALTER TABLE "governance_licenses" ADD CONSTRAINT "governance_licenses_license_id_fkey" FOREIGN KEY ("license_id") REFERENCES "licenses"("id") ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_project_roles" ADD CONSTRAINT "user_project_roles_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_project_roles" ADD CONSTRAINT "user_project_roles_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_project_roles" ADD CONSTRAINT "user_project_roles_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "project_roles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
