import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument } from './schemas/product.schema';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
  ) {}

  // AGREGÁ ESTA FUNCIÓN:
  async create(createProductDto: any): Promise<Product> {
    const newProduct = new this.productModel(createProductDto);
    return newProduct.save();
  }

  async findAllAvailable(): Promise<Product[]> {
    return this.productModel.find({ isActive: true }).exec();
  }

  async markAsSold(id: string): Promise<Product> {
    const updatedProduct = await this.productModel.findByIdAndUpdate(
      id,
      { isActive: false },
      { new: true },
    );
    if (!updatedProduct) throw new NotFoundException('Producto no encontrado');
    return updatedProduct;
  }
}