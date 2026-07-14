import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const userId = parseInt(query.userId as string)

  try {
    // ማሳሰቢያዎችን ማምጣት (ለጊዜው በዳታቤዝህ ላይ ሞዴል ከሌለህ እንዲህ እናስበው)
    // ብዙውን ጊዜ መልዕክቶች እና ሽያጮች እንደ ኖቲፊኬሽን ሊቆጠሩ ይችላሉ
    return [
      { id: 1, title: 'New Message', message: 'Abela sent you an inquiry about Plastic Bottles', time: '5 mins ago', type: 'message', read: false },
      { id: 2, title: 'Payment Received', message: 'You received ETB 2,500 from your last sale.', time: '2 hours ago', type: 'wallet', read: true },
      { id: 3, title: 'Account Verified', message: 'Your profile has been successfully verified.', time: '1 day ago', type: 'system', read: true },
    ]
  } catch (error) {
    return []
  }
})