-- CreateTable
CREATE TABLE "reports" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "filters" JSONB NOT NULL,
    "created_by" INTEGER NOT NULL,
    "edited_by" INTEGER,
    "emails" JSONB NOT NULL,
    "message" TEXT NOT NULL,
    "scheduling" JSONB,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "reports_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "report_projects" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "report_id" INTEGER NOT NULL,
    "project_id" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "report_projects_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "reports_id_nav_key" ON "reports"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "report_projects_id_nav_key" ON "report_projects"("id_nav");

-- AddForeignKey
ALTER TABLE "reports" ADD CONSTRAINT "reports_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reports" ADD CONSTRAINT "reports_edited_by_fkey" FOREIGN KEY ("edited_by") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "report_projects" ADD CONSTRAINT "report_projects_report_id_fkey" FOREIGN KEY ("report_id") REFERENCES "reports"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "report_projects" ADD CONSTRAINT "report_projects_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
