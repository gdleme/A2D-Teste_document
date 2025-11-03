-- CreateTable
CREATE TABLE "governance_notification_recipients" (
    "id" SERIAL NOT NULL,
    "id_nav" TEXT NOT NULL,
    "governance_id" INTEGER NOT NULL,
    "name" VARCHAR(255),
    "email" VARCHAR(255) NOT NULL,

    CONSTRAINT "governance_notification_recipients_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "governance_notification_recipients_id_nav_key" ON "governance_notification_recipients"("id_nav");

-- AddForeignKey
ALTER TABLE "governance_notification_recipients" ADD CONSTRAINT "governance_notification_recipients_governance_id_fkey" FOREIGN KEY ("governance_id") REFERENCES "governances"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
