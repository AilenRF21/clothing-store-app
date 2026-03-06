import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando carga de datos para Style K-Us...')

  // 1. Crear Categoría
  const catName = "American Vintage"
  let category = await prisma.category.findFirst({ where: { name: catName } })
  
  if (!category) {
    // Usamos el método nativo de Mongo para evitar errores de réplica en local
    await prisma.$runCommandRaw({
      insert: "Category",
      documents: [{ name: catName }]
    })
    category = await prisma.category.findFirst({ where: { name: catName } })
    console.log('✅ Categoría creada');
  }

  // 2. Crear tu usuario Admin (Cambiado de username a email para que coincida con tu Schema)
  const email = "admin@stylekus.com"
  const userExists = await prisma.user.findFirst({ where: { email } })
  
  if (!userExists) {
    await prisma.$runCommandRaw({
      insert: "User",
      documents: [{ 
        email: email, 
        password: "password_segura_123", // Acordate de cambiarla después
        role: "ADMIN" 
      }]
    })
    console.log('✅ Usuario Admin creado con email:', email)
  }

  console.log('🚀 ¡Proceso terminado! Ya podés ver Style K-Us funcionando.')
}

main()
  .catch((e) => {
    console.error('❌ Error en la carga:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })