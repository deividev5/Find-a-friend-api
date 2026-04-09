/*
  Warnings:

  - You are about to drop the column `CEP` on the `orgs` table. All the data in the column will be lost.
  - Added the required column `cep` to the `orgs` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "orgs" DROP COLUMN "CEP",
ADD COLUMN     "cep" TEXT NOT NULL;
