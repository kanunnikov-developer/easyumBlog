// app/[tag]/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { Eye } from 'lucide-react'
import { getPostBySlug, getPosts } from '@/lib/queries'   // используем новую функцию
import { Suspense } from 'react'
import ViewCounter from './ViewCounter'

type Props = {
  params: Promise<{ tag: string; slug: string }>
}

export async function generateStaticParams() {
  const allPosts = await getPosts()
  return allPosts.map((post) => ({
    tag: post.tags[0]?.slug || 'all',
    slug: post.slug,
  }))
}

export default async function PostPage({ params }: Props) {
  const { tag: tagSlug, slug } = await params

  const post = await getPostBySlug(slug, tagSlug)

  if (!post || !post.published) {
    notFound()
  }

  return (
    <Suspense fallback={<div className="max-container mt-20">Загрузка статьи...</div>}>
      <main className="min-h-screen pb-20">
        <div className="max-container">
          
          {/* Навигация */}
          <div className="mt-10 mb-8 flex items-center gap-4 flex-wrap">
            <a
              href={`/${tagSlug}`}
              className="text-sm text-dark/70 hover:text-accent transition-colors flex items-center gap-1 font-medium"
            >
              ← Назад к подборке
            </a>
          </div>

          {/* Статья */}
          <article className="max-w-4xl">
            {post.img && (
              <div className="relative rounded-3xl overflow-hidden mb-10 shadow-sm aspect-video">
                <Image
                  src={post.img}
                  alt={post.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            )}

            <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-8 text-dark">
              {post.title}
            </h1>

            {/* Метаданные с динамическим счётчиком */}
            <div className="flex items-center gap-6 text-sm text-dark/60 mb-12">
              <ViewCounter slug={slug} initialViews={post.views} />
              
              <time className="flex items-center gap-2">
                <span className="w-1 h-1 bg-dark/30 rounded-full" />
                {new Intl.DateTimeFormat('ru-RU', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                }).format(post.createdAt)}
              </time>
            </div>

            {post.tags.length > 0 && (
              <div className="flex flex-wrap gap-3 mb-12">
                {post.tags.map((tag) => (
                  <span
                    key={tag.slug}
                    className="px-5 py-2 bg-white border border-borders rounded-full text-sm font-medium text-accent"
                  >
                    #{tag.name}
                  </span>
                ))}
              </div>
            )}

            <div
              className="prose prose-lg max-w-none text-dark leading-relaxed"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </article>
        </div>
      </main>
    </Suspense>
  )
}