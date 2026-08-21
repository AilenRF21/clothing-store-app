import { Controller, Get, Post, Body, Patch, Param, Query } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';  // <-- nuevo import

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  async create(@Body() createProductDto: CreateProductDto) {   // <-- cambió "any" por "CreateProductDto"
    return this.productsService.create(createProductDto);
  }

  // MODIFICAMOS ESTE GET PARA SOPORTAR BÚSQUEDAS
  @Get()
  async findAll(@Query('search') search?: string) {
    // Si hay un término de búsqueda, usamos la función nueva
    if (search) {
      return this.productsService.findAll(search);
    }
    // Si no, devolvemos todos los disponibles como siempre
    return this.productsService.findAllAvailable();
  }

  // NUEVA RUTA PARA EL CARRUSEL DE LA LANDING
  @Get('featured')
  async findFeatured() {
    return this.productsService.findFeatured();
  }

  @Patch(':id/sell')
  async sell(@Param('id') id: string) {
    return this.productsService.markAsSold(id);
  }
}