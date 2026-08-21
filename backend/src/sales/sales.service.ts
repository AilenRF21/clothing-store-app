import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSaleDto } from './dto/create-sale.dto';
import { ExchangeSaleDto } from './dto/exchange-sale.dto';
import { FamilyAccount } from '@prisma/client';

@Injectable()
export class SalesService {
  constructor(private prisma: PrismaService) {}

  private generateTicketCode(): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = 'TK-';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  }

  async setAccountLimit(account: FamilyAccount, maxLimit: number) {
    const key = `MAX_TRANSFER_${account}`;
    return this.prisma.globalConfig.upsert({
      where: { key },
      update: { value: maxLimit.toString(), description: `Límite mensual transferencias para ${account}` },
      create: { key, value: maxLimit.toString(), description: `Límite mensual transferencias para ${account}` },
    });
  }

  async getAccountLimitsAndStatus() {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);

    const [salesMonth, configs] = await Promise.all([
      this.prisma.sale.findMany({
        where: {
          soldAt: { gte: startOfMonth, lte: endOfMonth },
          isCancelled: false,
          transferAmount: { gt: 0 },
        },
      }),
      this.prisma.globalConfig.findMany({
        where: { key: { startsWith: 'MAX_TRANSFER_' } },
      }),
    ]);

    const limitsMap: Record<string, number> = {};
    for (const conf of configs) {
      const accountName = conf.key.replace('MAX_TRANSFER_', '');
      limitsMap[accountName] = parseFloat(conf.value) || 0;
    }

    const accounts: FamilyAccount[] = ['AYLEN', 'PATRICIA', 'JAVIER', 'MILAGROS'];
    const result: Record<string, any> = {};

    for (const acc of accounts) {
      const totalTransferred = salesMonth
        .filter((s) => s.destinationAccount === acc)
        .reduce((sum, s) => sum + s.transferAmount, 0);

      const limit = limitsMap[acc] || 0; // 0 significa sin límite configurado
      const remaining = limit > 0 ? Math.max(0, limit - totalTransferred) : null;
      const percentageUsed = limit > 0 ? Math.round((totalTransferred / limit) * 100) : 0;

      let status = 'SAFE';
      if (limit > 0) {
        if (percentageUsed >= 100) status = 'EXCEEDED';
        else if (percentageUsed >= 85) status = 'DANGER';
        else if (percentageUsed >= 70) status = 'WARNING';
      }

      result[acc] = {
        monthlyLimit: limit,
        totalTransferredMonth: totalTransferred,
        remainingAvailable: remaining,
        percentageUsed,
        status,
      };
    }

    return {
      period: `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`,
      accounts: result,
    };
  }

  async createSale(createSaleDto: CreateSaleDto, sellerIdentity?: string) {
    const { items, cashAmount = 0, transferAmount = 0, destinationAccount, comment } = createSaleDto;
    const finalSellerName = sellerIdentity || createSaleDto.sellerName;

    if (!finalSellerName) {
      throw new BadRequestException('El nombre del vendedor es obligatorio.');
    }

    if (!items || items.length === 0) {
      throw new BadRequestException('La venta debe incluir al menos una prenda.');
    }

    const totalCalculated = items.reduce((sum, item) => sum + item.finalPrice, 0);
    const totalPaid = (cashAmount || 0) + (transferAmount || 0);

    if (Math.abs(totalCalculated - totalPaid) > 0.01) {
      throw new BadRequestException(`El pago ($${totalPaid}) no coincide con el total de las prendas ($${totalCalculated}).`);
    }

    if (transferAmount > 0 && !destinationAccount) {
      throw new BadRequestException('Debes especificar la cuenta familiar de destino para la transferencia.');
    }

    const productIds = items.map((i) => i.productId);
    const productsInDb = await this.prisma.product.findMany({
      where: { id: { in: productIds } },
    });

    if (productsInDb.length !== productIds.length) {
      throw new BadRequestException('Uno o más productos no existen.');
    }

    for (const prod of productsInDb) {
      if (prod.stock < 1) {
        throw new BadRequestException(`El producto "${prod.title}" no tiene stock disponible.`);
      }
    }

    return this.prisma.$transaction(async (tx) => {
      for (const item of items) {
        await tx.product.update({
          where: { id: item.productId },
          data: {
            stock: { decrement: 1 },
            isActive: false,
          },
        });
      }

      const sale = await tx.sale.create({
        data: {
          ticketCode: this.generateTicketCode(),
          sellerName: finalSellerName,
          cashAmount,
          transferAmount,
          destinationAccount: transferAmount > 0 ? destinationAccount : null,
          comment,
          items: {
            create: items.map((item) => {
              const p = productsInDb.find((prod) => prod.id === item.productId);
              return {
                productId: item.productId,
                productTitle: p ? p.title : 'Prenda',
                finalPrice: item.finalPrice,
              };
            }),
          },
        },
        include: {
          items: true,
        },
      });

      return sale;
    });
  }

  async processExchange(dto: ExchangeSaleDto, sellerIdentity?: string) {
    const finalSellerName = sellerIdentity || dto.sellerName;
    if (!finalSellerName) {
      throw new BadRequestException('El nombre del vendedor es obligatorio.');
    }

    const returnedItem = await this.prisma.saleItem.findUnique({
      where: { id: dto.returnedSaleItemId },
      include: { sale: true, product: true },
    });

    if (!returnedItem) {
      throw new NotFoundException('El ítem de venta a devolver no existe.');
    }

    if (returnedItem.isReturned) {
      throw new BadRequestException('Esta prenda ya fue devuelta o cambiada anteriormente.');
    }

    if (returnedItem.sale.isCancelled) {
      throw new BadRequestException('No se puede procesar cambio sobre una venta anulada.');
    }

    const newProduct = await this.prisma.product.findUnique({
      where: { id: dto.newProductId },
    });

    if (!newProduct) {
      throw new NotFoundException('La prenda nueva que el cliente desea llevar no existe.');
    }

    if (newProduct.stock < 1) {
      throw new BadRequestException(`La prenda "${newProduct.title}" no tiene stock.`);
    }

    const valueReturned = returnedItem.finalPrice;
    const valueNew = dto.newProductFinalPrice;
    const difference = valueNew - valueReturned;

    const cashPaid = dto.cashDifferenceAmount || 0;
    const transferPaid = dto.transferDifferenceAmount || 0;
    const totalDifferencePaid = cashPaid + transferPaid;

    if (difference > 0) {
      if (Math.abs(difference - totalDifferencePaid) > 0.01) {
        throw new BadRequestException(
          `La diferencia a cobrar es de $${difference}, pero se ingresaron $${totalDifferencePaid} ($${cashPaid} efvo + $${transferPaid} transf).`,
        );
      }
      if (transferPaid > 0 && !dto.destinationAccount) {
        throw new BadRequestException('Debes indicar la cuenta familiar de destino para la transferencia de la diferencia.');
      }
    }

    return this.prisma.$transaction(async (tx) => {
      await tx.saleItem.update({
        where: { id: returnedItem.id },
        data: { isReturned: true },
      });

      await tx.product.update({
        where: { id: returnedItem.productId },
        data: {
          stock: { increment: 1 },
          isActive: true,
        },
      });

      await tx.product.update({
        where: { id: newProduct.id },
        data: {
          stock: { decrement: 1 },
          isActive: false,
        },
      });

      const exchangeTicket = await tx.sale.create({
        data: {
          ticketCode: this.generateTicketCode(),
          sellerName: finalSellerName,
          cashAmount: difference > 0 ? cashPaid : 0,
          transferAmount: difference > 0 ? transferPaid : 0,
          destinationAccount: difference > 0 && transferPaid > 0 ? dto.destinationAccount : null,
          comment: `[CAMBIO] Devolvió: "${returnedItem.productTitle}" ($${valueReturned}). Llevó: "${newProduct.title}" ($${valueNew}). Ticket Orig: ${returnedItem.sale.ticketCode || returnedItem.sale.id}. Nota: ${dto.comment || 'Sin notas'}`,
          items: {
            create: [
              {
                productId: newProduct.id,
                productTitle: newProduct.title,
                finalPrice: valueNew,
              },
            ],
          },
        },
        include: {
          items: true,
        },
      });

      return exchangeTicket;
    });
  }

  async getTodaySales() {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const [sales, expenses] = await Promise.all([
      this.prisma.sale.findMany({
        where: {
          soldAt: {
            gte: startOfDay,
            lte: endOfDay,
          },
          isCancelled: false,
        },
        include: {
          items: true,
        },
        orderBy: { soldAt: 'desc' },
      }),
      this.prisma.expense.findMany({
        where: {
          date: {
            gte: startOfDay,
            lte: endOfDay,
          },
        },
        include: {
          expenseType: true,
        },
        orderBy: { date: 'desc' },
      }),
    ]);

    let totalCashInflow = 0;
    let totalTransferInflow = 0;

    const familyAccountsMap: Record<string, { inflow: number; outflow: number; net: number }> = {
      AYLEN: { inflow: 0, outflow: 0, net: 0 },
      PATRICIA: { inflow: 0, outflow: 0, net: 0 },
      JAVIER: { inflow: 0, outflow: 0, net: 0 },
      MILAGROS: { inflow: 0, outflow: 0, net: 0 },
    };

    for (const sale of sales) {
      totalCashInflow += sale.cashAmount;
      totalTransferInflow += sale.transferAmount;

      if (sale.transferAmount > 0 && sale.destinationAccount) {
        if (familyAccountsMap[sale.destinationAccount]) {
          familyAccountsMap[sale.destinationAccount].inflow += sale.transferAmount;
          familyAccountsMap[sale.destinationAccount].net += sale.transferAmount;
        }
      }
    }

    let totalCashOutflow = 0;
    let totalTransferOutflow = 0;

    for (const exp of expenses) {
      if (exp.isCashOutflow) {
        totalCashOutflow += exp.amount;
      } else {
        totalTransferOutflow += exp.amount;
        if (exp.fromAccount && familyAccountsMap[exp.fromAccount]) {
          familyAccountsMap[exp.fromAccount].outflow += exp.amount;
          familyAccountsMap[exp.fromAccount].net -= exp.amount;
        }
      }
    }

    const expectedCashInDrawer = totalCashInflow - totalCashOutflow;
    const grossSales = totalCashInflow + totalTransferInflow;
    const totalExpenses = totalCashOutflow + totalTransferOutflow;

    return {
      date: startOfDay.toISOString().split('T')[0],
      cashDrawer: {
        cashInflow: totalCashInflow,
        cashOutflow: totalCashOutflow,
        expectedCashInDrawer,
      },
      familyAccounts: familyAccountsMap,
      totals: {
        grossSales,
        totalExpenses,
        netCashFlow: grossSales - totalExpenses,
        salesCount: sales.length,
        expensesCount: expenses.length,
      },
      sales,
      expenses,
    };
  }

  async getSalesHistory(limit = 50) {
    return this.prisma.sale.findMany({
      take: limit,
      orderBy: { soldAt: 'desc' },
      include: { items: true },
    });
  }

  async cancelSale(saleId: string, cancelReason: string) {
    const sale = await this.prisma.sale.findUnique({
      where: { id: saleId },
      include: { items: true },
    });

    if (!sale) {
      throw new NotFoundException('La venta especificada no existe.');
    }

    if (sale.isCancelled) {
      throw new BadRequestException('Esta venta ya se encuentra anulada.');
    }

    return this.prisma.$transaction(async (tx) => {
      for (const item of sale.items) {
        if (!item.isReturned) {
          await tx.product.update({
            where: { id: item.productId },
            data: {
              stock: { increment: 1 },
              isActive: true,
            },
          });
        }
      }

      return tx.sale.update({
        where: { id: saleId },
        data: {
          isCancelled: true,
          cancelledAt: new Date(),
          cancelReason,
        },
        include: { items: true },
      });
    });
  }
}
