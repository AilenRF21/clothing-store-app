import { Controller, Post, Get, Body, Query, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { ExpensesService } from './expenses.service';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { CreateExpenseTypeDto } from './dto/create-expense-type.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
@Controller('expenses')
export class ExpensesController {
  constructor(private readonly expensesService: ExpensesService) {}

  @Post('types')
  @HttpCode(HttpStatus.CREATED)
  async createExpenseType(@Body() dto: CreateExpenseTypeDto) {
    return this.expensesService.createExpenseType(dto);
  }

  @Get('types')
  async getAllExpenseTypes() {
    return this.expensesService.getAllExpenseTypes();
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createExpense(
    @Body() dto: CreateExpenseDto,
    @CurrentUser() user: any,
  ) {
    const adminIdentifier = user?.name || user?.email || 'Admin';
    return this.expensesService.createExpense(dto, adminIdentifier);
  }

  @Get('today')
  async getTodayExpenses() {
    return this.expensesService.getTodayExpenses();
  }

  @Get('monthly-summary')
  async getMonthlySummary(
    @Query('year') year?: string,
    @Query('month') month?: string,
  ) {
    const now = new Date();
    const targetYear = year ? parseInt(year, 10) : now.getFullYear();
    const targetMonth = month ? parseInt(month, 10) : now.getMonth() + 1;

    return this.expensesService.getMonthlySummary(targetYear, targetMonth);
  }
}
