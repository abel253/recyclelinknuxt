import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  // 1. ከአድሚኑ ገጽ የሚላከውን መረጃ መቀበል
  const body = await readBody(event)
  const { listingId, amount, buyerId } = body

  try {
    // 2. ዳታቤዙን ማዘዝ (ሁሉንም ስራ በአንድ ላይ ለመስራት $transaction እንጠቀማለን)
    return await prisma.$transaction(async (tx) => {
      
      // --- የጠየቅከው ኮድ የሚገባበት ቦታ እዚህ ነው ---
      const updatedListing = await tx.listing.update({
        where: { id: parseInt(listingId) },
        data: { 
          status: "SOLD" // ዕቃውን ከገበያ ያጠፋዋል
        }
      })

      // 3. (ተጨማሪ) የሽያጭ ታሪክ መመዝገብ
      await tx.transaction.create({
        data: {
          amount: parseFloat(amount),
          listingId: parseInt(listingId),
          sellerId: updatedListing.userId,
          buyerId: parseInt(buyerId),
          status: "COMPLETED"
        }
      })

      // 4. (ተጨማሪ) ለሻጩ ዋሌት ላይ ብሩን መጨመር
      await tx.user.update({
        where: { id: updatedListing.userId },
        data: {
          balance: { increment: parseFloat(amount) }
        }
      })

      return { success: true, message: "ግብይቱ ጸድቋል፣ ዕቃው ከገበያ ጠፍቷል!" }
    })
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: "ማረጋገጥ አልተቻለም፡ " + error.message
    })
  }
})