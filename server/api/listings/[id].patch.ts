import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  const body = await readBody(event)

  try {
    const updatedListing = await prisma.listing.update({
      where: { id: parseInt(id as string) },
      data: {
        title: body.title,
        category: body.category,
        weight: body.weight,
        price: parseFloat(body.price),
        location: body.location,
        description: body.description,
      },
    })
    return { success: true, data: updatedListing }
  } catch (error) {
    throw createError({ statusCode: 500, message: 'ማስተካከል አልተቻለም' })
  }
})