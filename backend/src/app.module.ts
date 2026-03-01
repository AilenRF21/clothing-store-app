import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module'; // Importamos tu carpeta

@Module({
  imports: [
    // 1. Conexión a la base de datos de Docker
    // Usamos el nombre del servicio 'mongodb' definido en tu docker-compose
    MongooseModule.forRoot('mongodb://admin:password123@mongodb:27017/clothing_db?authSource=admin'),
    
    // 2. Registro del módulo de productos
    ProductsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}