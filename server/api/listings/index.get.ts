import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  // ከ URL ላይ የ user ID ን ይቀበላል
  const userId = getRouterParam(event, 'id')

  try {
    const listings = await prisma.listing.findMany({
      where: {
        // userId: userId // በ userId ፊልተር ለማድረግ (ዳታቤዝህ ላይ ካለህ)
        // ለጊዜው ሁሉንም እንዲያሳይ ከፈለግህ ከታች ያለውን ተጠቀም፡
      },
      orderBy: { createdAt: 'desc' }
    })
    return listings
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'መረጃውን ማግኘት አልተቻለም'
    })
  }
})