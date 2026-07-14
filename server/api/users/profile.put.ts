import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const userId = parseInt(body.userId)

  try {
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        fullName: body.fullName,
        email: body.email,
        phone: body.phone,
      }
    })
    return { success: true, user: updatedUser }
  } catch (error) {
    throw createError({ statusCode: 500, message: "ማስተካከል አልተቻለም" })
  }
})