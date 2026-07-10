import {PrismaClient} from "@prisma/client"


const prisma = new PrismaClient()



export default defineEventHandler(async(event)=>{


const body = await readBody(event)



const message = await prisma.message.create({

data:{


senderId:Number(body.senderId),

receiverId:Number(body.receiverId),

listingId:Number(body.listingId),

text:body.text


}


})


return message


})