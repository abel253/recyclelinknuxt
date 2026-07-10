import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  
  if (!body.userId) {
    throw createError({
      statusCode: 400,
      statusMessage: 'User ID መላክ አለብህ!'
    })
  }

  try {
    const listing = await prisma.listing.create({
      data: {
        title: body.title,
        category: body.category,
        weight: String(body.weight), 
        price: parseFloat(body.price) || 0,
        location: body.location,
        description: body.description,
        user: {
          // parseInt(body.userId) የሚለው Stringን ወደ Int (ቁጥር) ይቀይረዋል
          connect: { id: parseInt(body.userId) } 
        }
      }
    })
    return { success: true, listing }
  } catch (error: any) {
    console.error("Prisma Error:", error)
    throw createError({
      statusCode: 500,
      statusMessage: "ዳታቤዝ ስህተት፡ " + error.message
    })
  }
})