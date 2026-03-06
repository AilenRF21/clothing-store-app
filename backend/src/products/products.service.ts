import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument } from './schemas/product.schema';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
  ) {}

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

  async findFeatured(): Promise<Product[]> {
    return this.productModel.find({ isFeatured: true, isActive: true }).sort({ position: 1 }).exec();
  }

  // ESTA ES LA VERSIÓN CORREGIDA PARA MONGOOSE:
  async findAll(search?: string): Promise<Product[]> {
    if (search) {
      // Usamos una Expresión Regular para que no importe si es mayúscula o minúscula
      const searchRegex = new RegExp(search, 'i');
      
      return this.productModel.find({
        isActive: true, // Solo mostramos lo que está disponible
        $or: [
          { name: { $regex: searchRegex } },
          { description: { $regex: searchRegex } },
          { category: { $regex: searchRegex } },
        ],
      }).exec();
    }
    
    return this.productModel.find({ isActive: true }).exec();
  }
}