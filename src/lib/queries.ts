import prisma from "./prisma"

export async function getAllTags () {
    'use cache'

    return await prisma.tag.findMany({
        orderBy: {name: 'asc'}
    })
}

export async function getPosts(tagSlug?: string) {
  'use cache'

  const where = tagSlug && tagSlug !== 'all'
    ? {
        published: true,
        tags: {
          some: { slug: tagSlug }
        }
      }
    : { published: true }

  return await prisma.post.findMany({
    where,
    include: {
      tags: true,           // подтягиваем все теги поста
    },
    orderBy: {
      createdAt: 'desc',    // новые сверху
    },
  })
}