import { Controller, Get, Post, Body, Patch, Param } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  // ESTA ES LA RUTA QUE TE FALTA
  @Post()
  async create(@Body() createProductDto: any) {
    return this.productsService.create(createProductDto);
  }

  @Get()
  async findAll() {
    return this.productsService.findAllAvailable();
  }

  @Patch(':id/sell')
  async sell(@Param('id') id: string) {
    return this.productsService.markAsSold(id);
  }
}