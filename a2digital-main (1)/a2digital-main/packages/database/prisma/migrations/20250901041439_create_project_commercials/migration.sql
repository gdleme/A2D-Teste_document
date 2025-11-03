-- CreateTable
CREATE TABLE "project_commercials" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "owner_id" INTEGER NOT NULL,
    "project_id" INTEGER NOT NULL,
    "deal_quote_id" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "project_commercials_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "project_commercials_id_nav_key" ON "project_commercials"("id_nav");

-- AddForeignKey
ALTER TABLE "project_commercials" ADD CONSTRAINT "project_commercials_owner_id_fkey" FOREIGN KEY ("owner_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_commercials" ADD CONSTRAINT "project_commercials_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_commercials" ADD CONSTRAINT "project_commercials_deal_quote_id_fkey" FOREIGN KEY ("deal_quote_id") REFERENCES "hubspot_deal_quotes"("id") ON DELETE CASCADE ON UPDATE CASCADE;
