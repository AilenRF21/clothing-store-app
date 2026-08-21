import { Condition } from '@prisma/client';

export class CreateProductDto {
  title: string;
  description?: string;
  brand?: string;
  size: string;
  condition?: Condition;
  price: number;
  costPrice: number;
  images?: string[];
  stock?: number;
  categoryId?: string;
}