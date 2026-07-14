import { PrismaClient } from '@prisma/client'
import Pusher from 'pusher'

const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig() // የNuxt config እዚህ ጋር እናመጣለን
  const body = await readBody(event)

  // ፑሸርን መረጃውን በትክክል እናስረክባለን
  const pusher = new Pusher({
    appId: config.pusherAppId,
    key: config.public.pusherKey,
    secret: config.pusherSecret,
    cluster: config.public.pusherCluster,
    useTLS: true
  })

  try {
    const newMessage = await prisma.message.create({
  data: {
    content: body.content,
    senderId: Number(body.senderId),
    receiverId: Number(body.receiverId), // ይህ በትክክል መገባቱን ያረጋግጡ
    listingId: Number(body.listingId)
  }
})

// ፑሸር መላክ
await pusher.trigger('chat-channel', 'new-message', {
  message: newMessage
})

    return { success: true, message: newMessage }
  } catch (error: any) {
    console.error("Pusher or DB Error:", error)
    throw createError({ statusCode: 500, message: error.message })
  }
})