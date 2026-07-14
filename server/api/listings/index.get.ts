import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  try {
    const listings = await prisma.listing.findMany({
      where: {
        // ቁሱ ለገዢዎች እንዲታይ "ACTIVE" መሆን አለበት
        // አንዴ "Verify" ተደርጎ ሽያጩ ሲጠናቀቅ ስታተሱ ወደ "SOLD" ይቀየራል
        // ስለዚህ እዚህ ዝርዝር ውስጥ በራሱ ጊዜ አይካተትም (Marketplace ላይ ይጠፋል)
        status: "ACTIVE" 
      },
      orderBy: { 
        createdAt: 'desc' ,
        include: { user: true }
      }
    })
    return listings
  } catch (error) {
    console.error("Fetch Listings Error:", error)
    throw createError({
      statusCode: 500,
      statusMessage: 'መረጃውን ማግኘት አልተቻለም'
    })
  }
})