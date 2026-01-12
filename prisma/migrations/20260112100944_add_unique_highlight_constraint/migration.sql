/*
  Warnings:

  - A unique constraint covering the columns `[user_id,verse_id]` on the table `highlights` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "testimonies" ALTER COLUMN "content" DROP NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "highlights_user_id_verse_id_key" ON "highlights"("user_id", "verse_id");
