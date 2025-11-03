-- DropForeignKey
ALTER TABLE "user_departments" DROP CONSTRAINT "user_departments_company_department_id_fkey";

-- AddForeignKey
ALTER TABLE "user_departments" ADD CONSTRAINT "user_departments_company_department_id_fkey" FOREIGN KEY ("company_department_id") REFERENCES "company_departments"("id") ON DELETE CASCADE ON UPDATE CASCADE;
