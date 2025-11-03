-- AlterTable
ALTER TABLE "projects" ADD COLUMN     "payment_method_id" INTEGER;

-- CreateTable
CREATE TABLE "payment_methods" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "payment_methods_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "payment_methods_id_nav_key" ON "payment_methods"("id_nav");

-- CreateIndex
CREATE UNIQUE INDEX "payment_methods_title_key" ON "payment_methods"("title");

-- AddForeignKey
ALTER TABLE "projects" ADD CONSTRAINT "projects_payment_method_id_fkey" FOREIGN KEY ("payment_method_id") REFERENCES "payment_methods"("id") ON DELETE SET NULL ON UPDATE CASCADE;
