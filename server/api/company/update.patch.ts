import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  
  // 'recycle-link' የሚለውን slug በመጠቀም ዳታውን ያድሳል ወይም ከሌለ ይፈጥራል (Upsert)
  return await prisma.company.upsert({
    where: { slug: 'recycle-link' },
    update: {
      name: body.name,
      heroTitle: body.heroTitle,
      description: body.description,
      heroImage: body.heroImage,
      stats: body.stats,     // JSON ዳታ
      features: body.features // JSON ዳታ
    },
    create: {
      slug: 'recycle-link',
      name: body.name,
      heroTitle: body.heroTitle,
      description: body.description,
      stats: body.stats,
      features: body.features
    }
  });
});