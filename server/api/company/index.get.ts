import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export default defineEventHandler(async (event) => {
  try {
    // የRecycleLink መረጃን በ slug ፈልጎ ያመጣል
    const company = await prisma.company.findFirst({
      where: { slug: 'recycle-link' }
    });
    return company;
  } catch (error) {
    throw createError({ statusCode: 500, statusMessage: "ዳታ ማግኘት አልተቻለም" });
  }
});