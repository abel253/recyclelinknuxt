import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const userId = parseInt(query.userId as string)

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        fullName: true,
        email: true,
        phone: true,
        createdAt: true
      }
    })
    return user
  } catch (error) {
    throw createError({ statusCode: 500, message: "መረጃውን ማግኘት አልተቻለም" })
  }
})