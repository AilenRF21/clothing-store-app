import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBatchDto } from './dto/create-batch.dto';
import { UpdateBatchDto } from './dto/update-batch.dto';

@Injectable()
export class BatchesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateBatchDto) {
    return this.prisma.batch.create({
      data: {
        code: dto.code,
        name: dto.name,
        quantity: dto.quantity,
        goodsCost: dto.goodsCost,
        transportCost: dto.transportCost ?? 0,
        otherCosts: dto.otherCosts ?? 0,
      },
    });
  }

  async update(id: string, dto: UpdateBatchDto) {
    try {
      return await this.prisma.batch.update({
        where: { id },
        data: { code: dto.code },
      });
    } catch (error: any) {
      if (error.code === 'P2025') {
        throw new NotFoundException('El lote no existe.');
      }
      if (error.code === 'P2002') {
        throw new BadRequestException('Ya existe un lote con ese código.');
      }
      throw error;
    }
  }

  async findAll() {
    return this.prisma.batch.findMany({
      include: { products: true },
    });
  }

  async findOneWithStats(id: string) {
    const batch = await this.prisma.batch.findUnique({
      where: { id },
      include: {
        products: {
          include: { items: true },
        },
      },
    });

    if (!batch) {
      throw new NotFoundException('El lote no existe.');
    }

    const totalCost = batch.goodsCost + batch.transportCost + batch.otherCosts;
    const available = batch.products.filter((p) => p.stock > 0).length;
    const recovered = batch.products.reduce((sum, product) => {
      const soldFromThisProduct = product.items.reduce(
        (itemSum, item) => itemSum + item.finalPrice,
        0,
      );
      return sum + soldFromThisProduct;
    }, 0);

    return {
      ...batch,
      totalCost,
      available,
      recovered,
      profit: recovered - totalCost,
    };
  }
}
