export default defineEventHandler(async (event) => {
  return await prisma.listing.findMany({
    include: { user: { select: { fullName: true, email: true } } },
    orderBy: { createdAt: 'desc' }
  })
})