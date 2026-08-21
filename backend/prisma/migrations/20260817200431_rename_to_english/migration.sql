/*
  Warnings:

  - The values [GASTO_CASA,GASTO_NEGOCIO,COMPRA_STOCK] on the enum `ExpenseCategory` will be removed. If these variants are still used in the database, this will fail.
  - The values [EFECTIVO,TRANSFERENCIA] on the enum `PaymentType` will be removed. If these variants are still used in the database, this will fail.
  - The values [VENDEDOR] on the enum `Role` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `publicadoEnWeb` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the `ConfiguracionGlobal` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ItemVenta` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Venta` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "FamilyAccount" AS ENUM ('AYLEN', 'PATRICIA', 'JAVIER', 'MILAGROS');

-- AlterEnum
BEGIN;
CREATE TYPE "ExpenseCategory_new" AS ENUM ('HOME_EXPENSE', 'BUSINESS_EXPENSE', 'STOCK_PURCHASE');
ALTER TABLE "public"."DailyExpense" ALTER COLUMN "category" DROP DEFAULT;
ALTER TABLE "DailyExpense" ALTER COLUMN "category" TYPE "ExpenseCategory_new" USING ("category"::text::"ExpenseCategory_new");
ALTER TYPE "ExpenseCategory" RENAME TO "ExpenseCategory_old";
ALTER TYPE "ExpenseCategory_new" RENAME TO "ExpenseCategory";
DROP TYPE "public"."ExpenseCategory_old";
ALTER TABLE "DailyExpense" ALTER COLUMN "category" SET DEFAULT 'HOME_EXPENSE';
COMMIT;

-- AlterEnum
BEGIN;
CREATE TYPE "PaymentType_new" AS ENUM ('CASH', 'TRANSFER');
ALTER TABLE "DailyExpense" ALTER COLUMN "source" TYPE "PaymentType_new" USING ("source"::text::"PaymentType_new");
ALTER TYPE "PaymentType" RENAME TO "PaymentType_old";
ALTER TYPE "PaymentType_new" RENAME TO "PaymentType";
DROP TYPE "public"."PaymentType_old";
COMMIT;

-- AlterEnum
BEGIN;
CREATE TYPE "Role_new" AS ENUM ('ADMIN', 'SELLER', 'CUSTOMER');
ALTER TABLE "public"."User" ALTER COLUMN "role" DROP DEFAULT;
ALTER TABLE "User" ALTER COLUMN "role" TYPE "Role_new" USING ("role"::text::"Role_new");
ALTER TYPE "Role" RENAME TO "Role_old";
ALTER TYPE "Role_new" RENAME TO "Role";
DROP TYPE "public"."Role_old";
ALTER TABLE "User" ALTER COLUMN "role" SET DEFAULT 'CUSTOMER';
COMMIT;

-- DropForeignKey
ALTER TABLE "ItemVenta" DROP CONSTRAINT "ItemVenta_productId_fkey";

-- DropForeignKey
ALTER TABLE "ItemVenta" DROP CONSTRAINT "ItemVenta_ventaId_fkey";

-- AlterTable
ALTER TABLE "DailyExpense" ALTER COLUMN "category" SET DEFAULT 'HOME_EXPENSE';

-- AlterTable
ALTER TABLE "Product" DROP COLUMN "publicadoEnWeb",
ADD COLUMN     "publishedOnWeb" BOOLEAN NOT NULL DEFAULT false;

-- DropTable
DROP TABLE "ConfiguracionGlobal";

-- DropTable
DROP TABLE "ItemVenta";

-- DropTable
DROP TABLE "Venta";

-- DropEnum
DROP TYPE "CuentaFamiliar";

-- CreateTable
CREATE TABLE "Sale" (
    "id" TEXT NOT NULL,
    "sellerName" TEXT NOT NULL,
    "soldAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "cashAmount" DOUBLE PRECISION NOT NULL DEFAULT 0.0,
    "transferAmount" DOUBLE PRECISION NOT NULL DEFAULT 0.0,
    "destinationAccount" "FamilyAccount",
    "comment" TEXT,
    "correctedByAdmin" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Sale_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SaleItem" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "productTitle" TEXT NOT NULL,
    "finalPrice" DOUBLE PRECISION NOT NULL,
    "saleId" TEXT NOT NULL,

    CONSTRAINT "SaleItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GlobalConfig" (
    "id" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "description" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GlobalConfig_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "GlobalConfig_key_key" ON "GlobalConfig"("key");

-- AddForeignKey
ALTER TABLE "SaleItem" ADD CONSTRAINT "SaleItem_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SaleItem" ADD CONSTRAINT "SaleItem_saleId_fkey" FOREIGN KEY ("saleId") REFERENCES "Sale"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
