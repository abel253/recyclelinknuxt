import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  try {
    const [userCount, activeListings, soldListings, transactions] = await Promise.all([
      prisma.user.count(),
      prisma.listing.count({ where: { status: 'ACTIVE' } }),
      prisma.listing.count({ where: { status: 'SOLD' } }),
      prisma.transaction.findMany()
    ])

    const totalVolume = transactions.reduce((sum, t) => sum + t.amount, 0)

    return {
      userCount,
      activeListings,
      soldListings,
      totalVolume,
      recentTransactions: transactions.slice(0, 5)
    }
  } catch (e) {
    throw createError({ statusCode: 500, message: "Stats loading failed" })
  }
})