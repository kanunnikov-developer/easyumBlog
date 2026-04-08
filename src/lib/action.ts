// app/actions.ts
'use server'

import { cookies } from 'next/headers'
import prisma from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

const VIEW_COOKIE_PREFIX = 'viewed_post_'
const COOKIE_MAX_AGE = 60 * 60 * 24 // 24 часа

export async function incrementPostViews(slug: string): Promise<number> {
  const cookieStore = await cookies()
  const cookieName = `${VIEW_COOKIE_PREFIX}${slug}`

  if (cookieStore.has(cookieName)) {
    const post = await prisma.post.findUnique({
      where: { slug },
      select: { views: true },
    })
    return post?.views ?? 0
  }

  // Увеличиваем просмотры
  const updatedPost = await prisma.post.update({
    where: { slug },
    data: { views: { increment: 1 } },
    select: { views: true },
  })

  // Ставим cookie
  cookieStore.set(cookieName, 'true', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: COOKIE_MAX_AGE,
    path: '/',
  })

  // Важно! Перевалидируем только списки, где отображается счетчик
  revalidatePath('/', 'page')           // главная страница
  revalidatePath('/[tag]', 'page')      // все страницы тегов
  
  return updatedPost.views
}