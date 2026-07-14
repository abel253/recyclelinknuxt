import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  try {
    await prisma.listing.delete({
      where: { id: parseInt(id as string) }
    })
    return { success: true, message: 'Deleted successfully' }
  } catch (error) {
    throw createError({ statusCode: 500, message: 'Failed to delete' })
  }
})