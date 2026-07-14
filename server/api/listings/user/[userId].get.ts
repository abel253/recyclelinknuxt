import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  // 1. ከዩአርኤል (URL) ላይ የUser IDን መውሰድ
  const userIdParam = getRouterParam(event, 'userId')

  if (!userIdParam) {
    throw createError({
      statusCode: 400,
      statusMessage: 'User ID is required',
    })
  }

  try {
    // 2. በPrisma አማካኝነት የዚህን ተጠቃሚ ዕቃዎች ብቻ መፈለግ
    const listings = await prisma.listing.findMany({
      where: {
        userId: parseInt(userIdParam) // IDው ቁጥር መሆኑን እናረጋግጥ
      },
      orderBy: {
        createdAt: 'desc' // አዳዲስ ዕቃዎች ከላይ እንዲመጡ
      }
    })

    return listings

  } catch (error: any) {
    console.error("Fetch User Listings Error:", error)
    throw createError({
      statusCode: 500,
      statusMessage: 'ዳታውን ማምጣት አልተቻለም'
    })
  }
})