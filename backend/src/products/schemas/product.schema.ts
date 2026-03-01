import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProductDocument = Product & Document;

@Schema()
export class Product {
  @Prop({ required: true })
  name: string; // Título (ej: "Campera Bomber 90s")

  @Prop()
  description: string; // Detalles del estado de la prenda

  @Prop()
  category: string; // Ej: American Vintage, Sportswear

  @Prop({ required: true })
  price: number;

  @Prop()
  size: string; // El talle único

  @Prop({ default: true })
  isActive: boolean; // true = disponible, false = vendido

  @Prop()
  imageUrl: string;
}

export const ProductSchema = SchemaFactory.createForClass(Product);