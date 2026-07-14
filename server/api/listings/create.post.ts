import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event);

    // 1. ዳታው መኖሩን ቼክ ማድረግ
    if (!body.title || !body.price || !body.userId || !body.imageUrl) {
      throw createError({
        statusCode: 400,
        statusMessage: "ሁሉም አስፈላጊ ቦታዎች መሞላት አለባቸው (ምስልን ጨምሮ)",
      });
    }

    // 2. መረጃውን መመዝገብ
    const newListing = await prisma.listing.create({
      data: {
        title: body.title,
        category: body.category,
        weight: body.weight || "N/A",
        price: parseFloat(body.price.toString()), 
        location: body.location,
        description: body.description || "",
        imageUrl: body.imageUrl, // Base64 ምስሉ እዚህ ይገባል
        userId: parseInt(body.userId.toString()),
        status: "ACTIVE"
      },
    });

    return { success: true, data: newListing };

  } catch (error: any) {
    console.error("SERVER ERROR:", error);
    throw createError({
      statusCode: 500,
      statusMessage: "መመዝገብ አልተቻለም፡ " + error.message,
    });
  }
});