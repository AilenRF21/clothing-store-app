/*
  Warnings:

  - A unique constraint covering the columns `[ticketCode]` on the table `Sale` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Sale" ADD COLUMN     "cancelReason" TEXT,
ADD COLUMN     "cancelledAt" TIMESTAMP(3),
ADD COLUMN     "isCancelled" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "ticketCode" TEXT;

-- AlterTable
ALTER TABLE "SaleItem" ADD COLUMN     "isReturned" BOOLEAN NOT NULL DEFAULT false;

-- CreateIndex
CREATE UNIQUE INDEX "Sale_ticketCode_key" ON "Sale"("ticketCode");
