import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const idParam = getRouterParam(event, 'id')

  // 1. መታወቂያው (ID) መኖሩን እና ትክክለኛ ቁጥር መሆኑን ማረጋገጥ
  if (!idParam || isNaN(parseInt(idParam))) {
    throw createError({
      statusCode: 400,
      message: 'Invalid or missing Listing ID'
    })
  }

  try {
    // 2. ከዳታቤዝ ዕቃውን መፈለግ (የባለቤቱን መረጃ መርጦ በማካተት)
    const listing = await prisma.listing.findUnique({
      where: { id: parseInt(idParam) },
      include: {
        user: {
          select: {
            fullName: true,
            phone: true,
            email: true
          }
        }
      }
    })

    // 3. ዕቃው ካልተገኘ ስህተት መላክ
    if (!listing) {
      throw createError({
        statusCode: 404,
        message: 'Listing not found'
      })
    }

    // 4. የተዋሃደ ውጤት መመለስ (ለ Modal Preview እና ለ Contact ገጽ እንዲሆን ተደርጎ የተዋቀረ)
    return {
      // የዕቃው መረጃ (ለ Marketplace Preview Modal የሚጠቅሙ)
      id: listing.id,
      title: listing.title,
      category: listing.category,
      weight: listing.weight,
      price: listing.price,
      location: listing.location,
      description: listing.description,
      imageUrl: listing.imageUrl,
      status: listing.status,
      createdAt: listing.createdAt,

      // የሻጩ መረጃ (ለ Contact/Chat ገጽ የሚጠቅሙ)
      userId: listing.userId, // የሻጩ መለያ ለሜሴጅ መላኪያ
      sellerName: listing.user.fullName,
      sellerEmail: listing.user.email,
      sellerPhone: listing.user.phone,
      sellerLocation: listing.location, // የዕቃው ያለበት ቦታ እንደ ሻጭ አድራሻ ሊወሰድ ይችላል
    }

  } catch (error: any) {
    console.error("Fetch Listing Error Details:", error)
    throw createError({
      statusCode: error.statusCode || 500,
      message: error.message || 'Internal Server Error'
    })
  }
})