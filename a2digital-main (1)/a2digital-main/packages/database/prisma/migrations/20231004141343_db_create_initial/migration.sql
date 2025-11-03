-- CreateEnum
CREATE TYPE "UserTypes" AS ENUM ('A2', 'CUSTOMER');

-- CreateEnum
CREATE TYPE "Roles" AS ENUM ('ADMIN', 'MANAGER', 'COWORKER');

-- CreateEnum
CREATE TYPE "ProjectStatus" AS ENUM ('OPENING', 'ELABORATION', 'PROTOCOL', 'CONCLUSION');

-- CreateTable
CREATE TABLE "users" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "type" "UserTypes" NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "company_id" INTEGER NOT NULL,
    "role" "Roles" NOT NULL,
    "magic_hash" TEXT,
    "magic_expiration" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "companies" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "external_id" VARCHAR(255) NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "document" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "companies_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "company_departments" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "company_id" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "company_departments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_departments" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "user_id" INTEGER NOT NULL,
    "company_department_id" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "user_departments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_projects" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "user_id" INTEGER NOT NULL,
    "project_id" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "user_projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "company_department_projects" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "company_department_id" INTEGER NOT NULL,
    "project_id" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "company_department_projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "projects" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "external_id" VARCHAR(255) NOT NULL,
    "title" TEXT NOT NULL,
    "company_id" INTEGER,
    "estimated_at" TIMESTAMP(3),
    "pending" BOOLEAN NOT NULL,
    "status" "ProjectStatus" NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "scopes" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "external_id" VARCHAR(255) NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "project_id" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "scopes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tasks" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "external_id" VARCHAR(255) NOT NULL,
    "scope_id" INTEGER,
    "parent_task_id" INTEGER,
    "institution_id" INTEGER,
    "description" VARCHAR(255) NOT NULL,
    "assigned_to" INTEGER,
    "operational_ticket" TEXT,
    "protocol" VARCHAR(255),
    "protocoled" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tasks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "institutions" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "institutions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "documents" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "documents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "task_documents" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "task_id" INTEGER NOT NULL,
    "document_id" INTEGER NOT NULL,
    "url" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "task_documents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "changes" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "fields" JSON NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "changes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "entity_changes" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "company_id" INTEGER NOT NULL,
    "change_id" INTEGER NOT NULL,
    "before" JSON NOT NULL,
    "after" JSON NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "entity_changes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "banners" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "alt" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "published_at" TIMESTAMP(3) NOT NULL,
    "unpublished_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "banners_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "orders" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "external_id" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "orders_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "order_items" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "order_id" INTEGER NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "external_id" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "order_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "order_item_documents" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "order_item_id" INTEGER NOT NULL,
    "document_id" INTEGER NOT NULL,
    "url" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "order_item_documents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "order_item_costs" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "order_item_id" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "external_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "order_item_costs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "price_tables" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "price_tables_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "order_item_prices" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "order_item_id" INTEGER NOT NULL,
    "price_table_id" INTEGER NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "order_item_prices_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "order_item_cost_prices" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "order_item_costs_id" INTEGER NOT NULL,
    "price_table_id" INTEGER NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "order_item_cost_prices_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "company_price_tables" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "company_id" INTEGER NOT NULL,
    "price_table_id" INTEGER NOT NULL,
    "expired_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "company_price_tables_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "notifications" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "content" VARCHAR(255) NOT NULL,
    "target_id" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "notifications_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_id_nav_key" ON "users"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "companies_id_nav_key" ON "companies"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "companies_document_key" ON "companies"("document");

-- CreateIndex
CREATE UNIQUE INDEX "company_departments_id_nav_key" ON "company_departments"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "user_departments_id_nav_key" ON "user_departments"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "user_projects_id_nav_key" ON "user_projects"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "company_department_projects_id_nav_key" ON "company_department_projects"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "projects_id_nav_key" ON "projects"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "scopes_id_nav_key" ON "scopes"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "tasks_id_nav_key" ON "tasks"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "tasks_external_id_key" ON "tasks"("external_id");

-- CreateIndex
CREATE UNIQUE INDEX "tasks_parent_task_id_key" ON "tasks"("parent_task_id");

-- CreateIndex
CREATE UNIQUE INDEX "institutions_id_nav_key" ON "institutions"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "documents_id_nav_key" ON "documents"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "task_documents_id_nav_key" ON "task_documents"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "changes_id_nav_key" ON "changes"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "entity_changes_id_nav_key" ON "entity_changes"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "banners_id_nav_key" ON "banners"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "orders_id_nav_key" ON "orders"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "order_items_id_nav_key" ON "order_items"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "order_item_documents_id_nav_key" ON "order_item_documents"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "order_item_costs_id_nav_key" ON "order_item_costs"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "price_tables_id_nav_key" ON "price_tables"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "order_item_prices_id_nav_key" ON "order_item_prices"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "order_item_cost_prices_id_nav_key" ON "order_item_cost_prices"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "company_price_tables_id_nav_key" ON "company_price_tables"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "notifications_id_nav_key" ON "notifications"("id_nav");

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_company_id_fkey" FOREIGN KEY ("company_id") REFERENCES "companies"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "company_departments" ADD CONSTRAINT "company_departments_company_id_fkey" FOREIGN KEY ("company_id") REFERENCES "companies"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_departments" ADD CONSTRAINT "user_departments_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_departments" ADD CONSTRAINT "user_departments_company_department_id_fkey" FOREIGN KEY ("company_department_id") REFERENCES "company_departments"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_projects" ADD CONSTRAINT "user_projects_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_projects" ADD CONSTRAINT "user_projects_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "company_department_projects" ADD CONSTRAINT "company_department_projects_company_department_id_fkey" FOREIGN KEY ("company_department_id") REFERENCES "company_departments"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "company_department_projects" ADD CONSTRAINT "company_department_projects_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "projects" ADD CONSTRAINT "projects_company_id_fkey" FOREIGN KEY ("company_id") REFERENCES "companies"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "scopes" ADD CONSTRAINT "scopes_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_scope_id_fkey" FOREIGN KEY ("scope_id") REFERENCES "scopes"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_parent_task_id_fkey" FOREIGN KEY ("parent_task_id") REFERENCES "tasks"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_institution_id_fkey" FOREIGN KEY ("institution_id") REFERENCES "institutions"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_assigned_to_fkey" FOREIGN KEY ("assigned_to") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "task_documents" ADD CONSTRAINT "task_documents_task_id_fkey" FOREIGN KEY ("task_id") REFERENCES "tasks"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "task_documents" ADD CONSTRAINT "task_documents_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "documents"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "entity_changes" ADD CONSTRAINT "entity_changes_company_id_fkey" FOREIGN KEY ("company_id") REFERENCES "companies"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "entity_changes" ADD CONSTRAINT "entity_changes_change_id_fkey" FOREIGN KEY ("change_id") REFERENCES "changes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_items" ADD CONSTRAINT "order_items_order_id_fkey" FOREIGN KEY ("order_id") REFERENCES "orders"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_item_documents" ADD CONSTRAINT "order_item_documents_order_item_id_fkey" FOREIGN KEY ("order_item_id") REFERENCES "order_items"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_item_documents" ADD CONSTRAINT "order_item_documents_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "documents"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_item_costs" ADD CONSTRAINT "order_item_costs_order_item_id_fkey" FOREIGN KEY ("order_item_id") REFERENCES "order_items"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_item_prices" ADD CONSTRAINT "order_item_prices_order_item_id_fkey" FOREIGN KEY ("order_item_id") REFERENCES "order_items"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_item_prices" ADD CONSTRAINT "order_item_prices_price_table_id_fkey" FOREIGN KEY ("price_table_id") REFERENCES "price_tables"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_item_cost_prices" ADD CONSTRAINT "order_item_cost_prices_order_item_costs_id_fkey" FOREIGN KEY ("order_item_costs_id") REFERENCES "order_item_costs"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_item_cost_prices" ADD CONSTRAINT "order_item_cost_prices_price_table_id_fkey" FOREIGN KEY ("price_table_id") REFERENCES "price_tables"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "company_price_tables" ADD CONSTRAINT "company_price_tables_company_id_fkey" FOREIGN KEY ("company_id") REFERENCES "companies"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "company_price_tables" ADD CONSTRAINT "company_price_tables_price_table_id_fkey" FOREIGN KEY ("price_table_id") REFERENCES "price_tables"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_target_id_fkey" FOREIGN KEY ("target_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
