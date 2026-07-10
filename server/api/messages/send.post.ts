import Pusher from 'pusher'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig() // Nuxt configን ይጠራል
  const body = await readBody(event)

  // Pusherን እዚህ ውስጥ እናስነሳው (ደህንነቱ የተጠበቀ ነው)
  const pusher = new Pusher({
    appId: config.pusherAppId,
    key: config.public.pusherKey,
    secret: config.pusherSecret,
    cluster: config.public.pusherCluster,
    useTLS: true
  })

  try {
    const sId = Number(body.senderId)
    const rId = Number(body.receiverId)

    // 1. ዳታቤዝ ውስጥ አስቀምጥ
    const message = await prisma.message.create({
      data: {
        content: body.text, 
        senderId: sId,
        receiverId: rId
      }
    })

    // 2. ለ Pusher ንገረው (ይህ ነው በዌብሳይቱ ላይ መታየት ያለበት)
    console.log("Attempting to trigger Pusher...");
    await pusher.trigger('chat-channel', 'new-message', {
      message: message
    })
    console.log("Pusher trigger SUCCESS!");

    return message
  } catch (error: any) {
    console.error("PUSHER ERROR DETAILS:", error); // ስህተቱን ተርሚናል ላይ ያሳየናል
    throw createError({
      statusCode: 500,
      statusMessage: "Pusher ስህተት፡ " + error.message
    })
  }
})