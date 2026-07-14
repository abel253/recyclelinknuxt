import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()
export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const myId = parseInt(query.myId as string);
  const sellerId = parseInt(query.sellerId as string);
  const listingId = parseInt(query.listingId as string);

  return await prisma.message.findMany({
    where: {
      listingId: listingId,
      OR: [
        { senderId: myId, receiverId: sellerId },
        { senderId: sellerId, receiverId: myId }
      ]
    },
    orderBy: { createdAt: 'asc' }
  });
});