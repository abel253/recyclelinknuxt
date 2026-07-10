import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export default defineEventHandler(async (event) => {
  // ከURL ላይ የUser ID መቀበል
  const userId = getRouterParam(event, 'id');

  if (!userId) {
    throw createError({
      statusCode: 400,
      statusMessage: "User ID is required",
    });
  }

  try {
    const listings = await prisma.listing.findMany({
      where: {
        userId: parseInt(userId),
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return listings;
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: "Database Error",
    });
  }
});