-- AlterTable
ALTER TABLE "projects" ADD COLUMN     "squad_id" INTEGER;

-- CreateTable
CREATE TABLE "squads" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "leader" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "squads_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "squads_id_nav_key" ON "squads"("id_nav");

-- AddForeignKey
ALTER TABLE "projects" ADD CONSTRAINT "projects_squad_id_fkey" FOREIGN KEY ("squad_id") REFERENCES "squads"("id") ON DELETE SET NULL ON UPDATE CASCADE;
