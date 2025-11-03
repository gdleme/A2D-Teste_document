/*
  Warnings:

  - You are about to drop the `project_roles` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `user_project_roles` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `role` to the `user_projects` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "UserProjectRole" AS ENUM ('ADMIN', 'VISITOR', 'OWNER');

-- DropForeignKey
ALTER TABLE "user_project_roles" DROP CONSTRAINT "user_project_roles_project_id_fkey";

-- DropForeignKey
ALTER TABLE "user_project_roles" DROP CONSTRAINT "user_project_roles_role_id_fkey";

-- DropForeignKey
ALTER TABLE "user_project_roles" DROP CONSTRAINT "user_project_roles_user_id_fkey";

-- DropForeignKey
ALTER TABLE "user_projects" DROP CONSTRAINT "user_projects_project_id_fkey";

-- DropForeignKey
ALTER TABLE "user_projects" DROP CONSTRAINT "user_projects_user_id_fkey";

-- AlterTable
ALTER TABLE "user_projects" ADD COLUMN     "expired_at" TIMESTAMP(3),
ADD COLUMN     "role" "UserProjectRole" NOT NULL;

-- DropTable
DROP TABLE "project_roles";

-- DropTable
DROP TABLE "user_project_roles";

-- AddForeignKey
ALTER TABLE "user_projects" ADD CONSTRAINT "user_projects_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_projects" ADD CONSTRAINT "user_projects_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
