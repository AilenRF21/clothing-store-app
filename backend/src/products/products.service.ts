import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async create(createProductDto: CreateProductDto) {
    return this.prisma.product.create({
      data: createProductDto as Prisma.ProductUncheckedCreateInput,
    });
  }

  async findAllAvailable() {
    return this.prisma.product.findMany({
      where: { isActive: true },
    });
  }

  async markAsSold(id: string) {
    try {
      return await this.prisma.product.update({
        where: { id },
        data: { isActive: false, stock: 0 },
      });
    } catch (error) {
      throw new NotFoundException('Producto no encontrado');
    }
  }

  async findFeatured() {
    return this.prisma.product.findMany({
      where: { isFeatured: true, isActive: true },
    });
  }

  async findAll(search?: string) {
    if (search) {
      return this.prisma.product.findMany({
        where: {
          isActive: true,
          OR: [
            { title: { contains: search, mode: 'insensitive' } },
          ],
        },
      });
    }

    return this.prisma.product.findMany({
      where: { isActive: true },
    });
  }
}
