import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const userId = parseInt(getRouterParam(event, 'userId') as string)

  try {
    // 1. የለጠፋቸው ዕቃዎች ብዛት
    const totalListings = await prisma.listing.count({ where: { userId } })

    // 2. ጠቅላላ ግብይቶች (Transactions) እና የተገኘ ብር
    const transactions = await prisma.transaction.findMany({
      where: { sellerId: userId }
    })
    const totalEarnings = transactions.reduce((sum, t) => sum + t.amount, 0)
    const completedDeals = transactions.length

    // 3. ጠቅላላ ክብደት (Eco-impact) - ኪሎግራምን ወደ ቶን ለመቀየር
    // ማሳሰቢያ፡ በሊስቲንግህ ላይ ክብደት (weight) እንደ String "50kg" ከተቀመጠ ቁጥሩን ብቻ እንወስዳለን
    const listings = await prisma.listing.findMany({ 
      where: { userId, transactions: { some: {} } } // የተሸጡትን ብቻ
    })
    
    let totalKgs = 0
    listings.forEach(l => {
      const weightNum = parseFloat(l.weight) || 0
      totalKgs += weightNum
    })

    // 4. በዘርፍ መለየት (Category Breakdown)
    const categoryStats = await prisma.listing.groupBy({
      by: ['category'],
      where: { userId },
      _count: { id: true }
    })

    return {
      totalListings,
      totalEarnings,
      completedDeals,
      totalTons: (totalKgs / 1000).toFixed(2), // ቶን
      categories: categoryStats
    }
  } catch (error) {
    throw createError({ statusCode: 500, message: "Stats loading failed" })
  }
})