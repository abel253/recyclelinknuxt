import { PrismaClient } from "@prisma/client"


const prisma = new PrismaClient()


export default defineEventHandler(async () => {


  const listings = await prisma.listing.findMany({

    include: {

      user: {

        select: {

          id: true,
          fullName: true,
          phone: true

        }

      }

    },


    orderBy: {

      createdAt: "desc"

    }

  })


  return listings


})