-- CreateTable
CREATE TABLE "user_governances" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "governance_id" INTEGER NOT NULL,
    "role" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "user_governances_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "user_governances" ADD CONSTRAINT "user_governances_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_governances" ADD CONSTRAINT "user_governances_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE CASCADE ON UPDATE CASCADE;
