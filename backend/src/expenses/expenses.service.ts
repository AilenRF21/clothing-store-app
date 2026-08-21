import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { CreateExpenseTypeDto } from './dto/create-expense-type.dto';

@Injectable()
export class ExpensesService {
  constructor(private prisma: PrismaService) {}

  async createExpenseType(dto: CreateExpenseTypeDto) {
    const normalizedName = dto.name.trim();
    const existing = await this.prisma.expenseType.findUnique({
      where: { name: normalizedName },
    });

    if (existing) {
      return existing;
    }

    return this.prisma.expenseType.create({
      data: {
        name: normalizedName,
        description: dto.description,
      },
    });
  }

  async getAllExpenseTypes() {
    return this.prisma.expenseType.findMany({
      orderBy: { name: 'asc' },
    });
  }

  async createExpense(dto: CreateExpenseDto, adminIdentifier: string) {
    let finalTypeId = dto.expenseTypeId;

    if (!finalTypeId && dto.expenseTypeName) {
      const normalizedName = dto.expenseTypeName.trim();
      let type = await this.prisma.expenseType.findUnique({
        where: { name: normalizedName },
      });

      if (!type) {
        type = await this.prisma.expenseType.create({
          data: { name: normalizedName },
        });
      }
      finalTypeId = type.id;
    }

    if (!finalTypeId) {
      throw new BadRequestException('Debes indicar un tipo de gasto (ID o nombre).');
    }

    const typeExists = await this.prisma.expenseType.findUnique({
      where: { id: finalTypeId },
    });

    if (!typeExists) {
      throw new NotFoundException('El tipo de gasto especificado no existe.');
    }

    const isCash = dto.isCashOutflow ?? true;
    if (!isCash && !dto.fromAccount) {
      throw new BadRequestException('Si el gasto no es en efectivo, debes especificar la cuenta de origen (fromAccount).');
    }

    return this.prisma.expense.create({
      data: {
        amount: dto.amount,
        date: dto.date ? new Date(dto.date) : new Date(),
        expenseTypeId: finalTypeId,
        isCashOutflow: isCash,
        fromAccount: isCash ? null : dto.fromAccount,
        registeredBy: adminIdentifier,
        comment: dto.comment,
      },
      include: {
        expenseType: true,
      },
    });
  }

  async getTodayExpenses() {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const expenses = await this.prisma.expense.findMany({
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
    });

    const totalCash = expenses
      .filter((e) => e.isCashOutflow)
      .reduce((sum, e) => sum + e.amount, 0);

    const totalTransfer = expenses
      .filter((e) => !e.isCashOutflow)
      .reduce((sum, e) => sum + e.amount, 0);

    return {
      date: startOfDay.toISOString().split('T')[0],
      totalExpensesCount: expenses.length,
      summary: {
        totalCashOutflow: totalCash,
        totalTransferOutflow: totalTransfer,
        totalGeneral: totalCash + totalTransfer,
      },
      expenses,
    };
  }

  async getMonthlySummary(year: number, month: number) {
    const startOfMonth = new Date(year, month - 1, 1);
    const endOfMonth = new Date(year, month, 0, 23, 59, 59, 999);

    const expenses = await this.prisma.expense.findMany({
      where: {
        date: {
          gte: startOfMonth,
          lte: endOfMonth,
        },
      },
      include: {
        expenseType: true,
      },
    });

    const byType: Record<string, { count: number; total: number }> = {};
    let totalCash = 0;
    let totalTransfer = 0;

    for (const exp of expenses) {
      const typeName = exp.expenseType.name;
      if (!byType[typeName]) {
        byType[typeName] = { count: 0, total: 0 };
      }
      byType[typeName].count += 1;
      byType[typeName].total += exp.amount;

      if (exp.isCashOutflow) {
        totalCash += exp.amount;
      } else {
        totalTransfer += exp.amount;
      }
    }

    return {
      period: `${year}-${String(month).padStart(2, '0')}`,
      totalExpensesCount: expenses.length,
      summary: {
        totalCashOutflow: totalCash,
        totalTransferOutflow: totalTransfer,
        totalGeneral: totalCash + totalTransfer,
      },
      breakdownByType: byType,
      expenses,
    };
  }
}
