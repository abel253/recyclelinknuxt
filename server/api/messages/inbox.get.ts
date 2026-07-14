import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const myId = parseInt(query.userId as string)

  try {
    // ከእኔ ጋር የተያያዙ ሁሉንም መልዕክቶች አምጣ
    const messages = await prisma.message.findMany({
      where: {
        OR: [{ senderId: myId }, { receiverId: myId }]
      },
      include: {
        sender: { select: { fullName: true } },
        receiver: { select: { fullName: true } },
        listing: { select: { title: true } }
      },
      orderBy: { createdAt: 'desc' }
    })

    // ቻቶቹን (Conversations) ለይቶ ማውጣት
    const inboxMap = new Map()

    for (const msg of messages) {
      // ከማን ጋር ነው የማወራው? (እኔ ላኪ ከሆንኩ ተቀባዩ ነው፣ ተቀባይ ከሆንኩ ላኪው ነው)
      const otherUser = msg.senderId === myId ? msg.receiver : msg.sender
      const otherId = msg.senderId === myId ? msg.receiverId : msg.senderId
      
      // በአንድ ቁስ (Listing) ላይ በአንድ ሰው የተደረገን ቻት በአንድ እንዲመደብ መታወቂያ (Key) እንስራ
      const conversationKey = `${otherId}-${msg.listingId}`

      if (!inboxMap.has(conversationKey)) {
        inboxMap.set(conversationKey, {
          id: msg.id,
          listingId: msg.listingId,
          otherUserId: otherId,
          otherUserName: otherUser.fullName,
          listingTitle: msg.listing?.title || 'General Chat',
          lastMessage: msg.content,
          time: msg.createdAt
        })
      }
    }

    return Array.from(inboxMap.values())
  } catch (error) {
    console.error(error)
    return []
  }
})