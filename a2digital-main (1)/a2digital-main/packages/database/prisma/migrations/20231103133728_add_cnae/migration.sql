-- CreateTable
CREATE TABLE "cnaes" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "code" VARCHAR(255) NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "cnaes_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "cnaes_id_nav_key" ON "cnaes"("id_nav");
