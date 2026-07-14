import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')

  try {
    await prisma.user.delete({
      where: { id: Number(id) }
    })
    return { message: "ተጠቃሚው ጠፍቷል" }
  } catch (error) {
    throw createError({
      statusCode: 400,
      statusMessage: 'ተጠቃሚውን ማጥፋት አልተቻለም'
    })
  }
})