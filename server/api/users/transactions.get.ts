import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const userId = parseInt(query.userId as string)

  try {
    const transactions = await prisma.transaction.findMany({
      where: {
        OR: [
          { sellerId: userId },
          { buyerId: userId }
        ]
      },
      include: {
        listing: { select: { title: true, category: true } }
      },
      orderBy: { createdAt: 'desc' }
    })
    return transactions
  } catch (error) {
    return []
  }
})