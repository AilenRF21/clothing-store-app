import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando carga de datos para Vintage Patricia...')

  // 1. Crear Categoría (Usamos una técnica que evita la validación de transacciones de Prisma)
  const catName = "American Vintage"
  let category = await prisma.category.findFirst({ where: { name: catName } })
  
  if (!category) {
    // Usamos el método nativo de Mongo a través de Prisma para saltar el error P2031
    await prisma.$runCommandRaw({
      insert: "Category",
      documents: [{ name: catName }]
    })
    category = await prisma.category.findFirst({ where: { name: catName } })
    console.log('✅ Categoría creada')
  }

  // 2. Crear tu usuario Admin
  const username = "ailen_admin"
  const userExists = await prisma.user.findFirst({ where: { username } })
  
  if (!userExists) {
    await prisma.$runCommandRaw({
      insert: "User",
      documents: [{ 
        username: username, 
        password: "password_segura_123", 
        role: "ADMIN" 
      }]
    })
    console.log('✅ Usuario Admin creado')
  }

  console.log('🚀 ¡Proceso terminado! Ya tenés tu acceso y categorías listas.')
}

main()
  .catch((e) => {
    console.error('❌ Error en la carga:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })