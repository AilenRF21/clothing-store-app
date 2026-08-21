import { PrismaClient, Role, Condition } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  await prisma.saleItem.deleteMany({});
  await prisma.sale.deleteMany({});
  await prisma.order.deleteMany({});
  await prisma.product.deleteMany({});
  await prisma.category.deleteMany({});
  await prisma.user.deleteMany({});

  console.log('🧹 Base de datos limpia.');

  const hashedPassword = await bcrypt.hash('password123', 10);

  const admin = await prisma.user.create({
    data: {
      email: 'admin@vintagepatricia.com',
      password: hashedPassword,
      name: 'Ailen',
      role: Role.ADMIN,
    },
  });

  console.log('👤 Usuario Admin creado.');

  const catCamperas = await prisma.category.create({ data: { name: 'Camperas' } });
  const catPantalones = await prisma.category.create({ data: { name: 'Pantalones' } });
  const catRemeras = await prisma.category.create({ data: { name: 'Remeras' } });

  console.log('📦 Categorías creadas.');

  await prisma.product.createMany({
    data: [
      {
        title: 'Campera Rompeviento Deportiva',
        brand: 'Nike',
        description: 'Campera de abrigo liviana, ideal para media estación. Calidad premium.',
        size: 'L',
        condition: Condition.EXCELLENT,
        price: 45000,
        costPrice: 20000,
        stock: 2,
        publishedOnWeb: true,
        isActive: true,
        categoryId: catCamperas.id,
      },
      {
        title: 'Pantalón Cargo Urbano',
        brand: 'Adidas',
        description: 'Pantalón cómodo con bolsillos laterales, excelente calce.',
        size: 'M',
        condition: Condition.NEW,
        price: 38000,
        costPrice: 15000,
        stock: 3,
        publishedOnWeb: true,
        isActive: true,
        isFeatured: true,
        categoryId: catPantalones.id,
      },
      {
        title: 'Remera Oversize Retro',
        brand: 'Champion',
        description: 'Remera de algodón pesado con estampa en la espalda.',
        size: 'XL',
        condition: Condition.VERY_GOOD,
        price: 22000,
        costPrice: 9000,
        stock: 1,
        publishedOnWeb: false,
        isActive: true,
        categoryId: catRemeras.id,
      },
    ],
  });

  console.log('👕 Productos de ropa iniciales cargados con éxito.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });