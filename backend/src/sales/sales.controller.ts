import { Controller, Post, Body, Get, Param, Patch, UseGuards, Query } from '@nestjs/common';
import { SalesService } from './sales.service';
import { CreateSaleDto } from './dto/create-sale.dto';
import { ExchangeSaleDto } from './dto/exchange-sale.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { FamilyAccount } from '@prisma/client';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('sales')
export class SalesController {
  constructor(private readonly salesService: SalesService) {}

  @Post()
  @Roles('ADMIN', 'SELLER')
  async create(
    @Body() createSaleDto: CreateSaleDto,
    @CurrentUser() user: any,
  ) {
    const sellerIdentity = user?.name || user?.email;
    return this.salesService.createSale(createSaleDto, sellerIdentity);
  }

  @Post('exchange')
  @Roles('ADMIN', 'SELLER')
  async exchange(
    @Body() dto: ExchangeSaleDto,
    @CurrentUser() user: any,
  ) {
    const sellerIdentity = user?.name || user?.email;
    return this.salesService.processExchange(dto, sellerIdentity);
  }

  @Get('today')
  @Roles('ADMIN', 'SELLER')
  async getTodaySales() {
    return this.salesService.getTodaySales();
  }

  @Get('history')
  @Roles('ADMIN')
  async getSalesHistory(@Query('limit') limit?: string) {
    const parsedLimit = limit ? parseInt(limit, 10) : 50;
    return this.salesService.getSalesHistory(parsedLimit);
  }

  @Get('accounts/status')
  @Roles('ADMIN')
  async getAccountStatus() {
    return this.salesService.getAccountLimitsAndStatus();
  }

  @Post('accounts/limit')
  @Roles('ADMIN')
  async setAccountLimit(
    @Body('account') account: FamilyAccount,
    @Body('limit') limit: number,
  ) {
    return this.salesService.setAccountLimit(account, limit);
  }

  @Patch(':id/cancel')
  @Roles('ADMIN')
  async cancelSale(
    @Param('id') id: string,
    @Body('reason') reason: string,
  ) {
    return this.salesService.cancelSale(id, reason);
  }
}
