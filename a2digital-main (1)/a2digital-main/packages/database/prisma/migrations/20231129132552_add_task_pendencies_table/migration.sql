-- CreateTable
CREATE TABLE "task_pendencies" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "external_id" TEXT NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "task_id" INTEGER,
    "issue_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "task_pendencies_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "task_pendencies_id_nav_key" ON "task_pendencies"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "task_pendencies_external_id_key" ON "task_pendencies"("external_id");

-- AddForeignKey
ALTER TABLE "task_pendencies" ADD CONSTRAINT "task_pendencies_task_id_fkey" FOREIGN KEY ("task_id") REFERENCES "tasks"("id") ON DELETE SET NULL ON UPDATE CASCADE;
