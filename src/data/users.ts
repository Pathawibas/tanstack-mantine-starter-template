import { createServerFn } from '@tanstack/react-start'
import prisma from '@/lib/db'

export const getUsers = createServerFn({
  method: 'GET',
}).handler(async () => {
  const users = await prisma.user.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  })
  return users
})
