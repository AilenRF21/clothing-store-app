import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Esto permite que tu Frontend (Next.js) hable con el Backend sin bloqueos
  app.enableCors(); 
  
  // Escuchamos en el puerto 3000 (el que abrimos en Docker)
  await app.listen(3000, '0.0.0.0');
  console.log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap();