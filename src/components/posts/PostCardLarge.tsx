// components/posts/PostCardLarge.tsx
import Link from 'next/link'
import Image from 'next/image'
import { Eye, Calendar } from 'lucide-react'

type PostCardLargeProps = {
  post: {
    id: number
    title: string
    slug: string
    img?: string | null
    excerpt?: string | null
    views: number
    createdAt: Date
    tags: Array<{ name: string; slug: string }>
  }
  tagSlug?: string
}

export default function PostCardLarge({ post, tagSlug }: PostCardLargeProps) {
  const postUrl = tagSlug && tagSlug !== 'all' 
    ? `/${tagSlug}/${post.slug}` 
    : `/${post.slug}`

  return (
    <div className="group block mb-12">
      <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
        
        {/* Изображение (Заглушка или фото) */}
        <div className="relative w-full md:w-1/2 aspect-16/10 bg-placeholder rounded-[32px] overflow-hidden">
          {post.img ? (
            <Image
              src={post.img}
              alt={post.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
          ) : (
            <div className="w-full h-full bg-placeholder flex items-center justify-center">
               {/* Можно добавить иконку здесь, если нужно */}
            </div>
          )}
        </div>

        {/* Контент */}
        <div className="flex-1 flex flex-col py-2">
          {/* Дата и просмотры */}
          <div className="flex items-center gap-4 mb-4 text-sm text-placeholder">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <time>
                {new Intl.DateTimeFormat('ru-RU', { 
                  day: 'numeric', 
                  month: 'long',
                  year: 'numeric'
                }).format(post.createdAt)}
              </time>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              <span>{post.views.toLocaleString('ru-RU')}</span>
            </div>
          </div>

          <h2 className="text-2xl md:text-4xl font-bold leading-tight tracking-tight text-accent group-hover:text-accent/80 transition-colors">
            {post.title}
          </h2>

          {post.excerpt && (
            <p className="mt-4 text-[#252525] text-lg leading-relaxed line-clamp-4 font-medium opacity-90">
              {post.excerpt}
            </p>
          )}

          <div className="mt-8">
            <Link href={postUrl}>
              <span className="inline-block px-10 py-3.5 rounded-full border border-red text-red text-lg font-medium hover:bg-red hover:text-white transition-all duration-300">
                Читать статью
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}