// server/api/admin/users.get.ts
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: 'desc' }
    })
    return users
  } catch (error) {
    console.error("Database Fetch Error:", error) // ይህንን Terminal ላይ ታየዋለህ
    throw createError({
      statusCode: 500,
      message: 'Failed to fetch users from database'
    })
  }
})