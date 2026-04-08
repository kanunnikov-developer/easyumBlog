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

// Получаем один пост по slug (опционально с проверкой тега)
export async function getPostBySlug(slug: string, tagSlug?: string) {
  'use cache'

  const post = await prisma.post.findUnique({
    where: { slug },
    include: {
      tags: true,
    },
  })

  if (!post) return null

  // Если передан tagSlug — проверяем, есть ли у поста этот тег
  if (tagSlug && tagSlug !== 'all') {
    const hasTag = post.tags.some((tag) => tag.slug === tagSlug)
    if (!hasTag) return null
  }

  return post
}