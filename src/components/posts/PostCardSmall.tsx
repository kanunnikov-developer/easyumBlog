// components/posts/PostCardSmall.tsx
import Link from 'next/link'
import Image from 'next/image'
import { Eye, Calendar } from 'lucide-react'

type PostCardSmallProps = {
  post: {
    id: number
    title: string
    slug: string
    img?: string | null
    excerpt?: string | null
    views: number
    createdAt: Date
  }
  tagSlug?: string
}

export default function PostCardSmall({ post, tagSlug }: PostCardSmallProps) {
  const postUrl = tagSlug && tagSlug !== 'all' 
    ? `/${tagSlug}/${post.slug}` 
    : `/${post.slug}`

  return (
    <div className="group block h-full">
      <div className="flex flex-col h-full">
        
        {/* Изображение */}
        <div className="relative w-full aspect-16/10 bg-placeholder rounded-[32px] overflow-hidden mb-6">
          {post.img ? (
            <Image
              src={post.img}
              alt={post.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full bg-placeholder" />
          )}
        </div>

        {/* Контент */}
        <div className="flex flex-col flex-1">
          {/* Дата и просмотры */}
          <div className="flex items-center gap-4 mb-3 text-sm text-placeholder">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              <time>
                {new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).format(post.createdAt)}
              </time>
            </div>
            <div className="flex items-center gap-1.5">
              <Eye className="w-4 h-4" />
              <span>{post.views}</span>
            </div>
          </div>

          <h3 className="text-xl md:text-2xl font-bold leading-tight text-accent group-hover:text-accent/80 transition-colors line-clamp-2">
            {post.title}
          </h3>

          {post.excerpt && (
            <p className="mt-3 text-[#252525] text-base leading-relaxed line-clamp-3 opacity-90 font-medium">
              {post.excerpt}
            </p>
          )}

          <div className="mt-6">
            <Link href={postUrl}>
              <span className="inline-block px-8 py-2.5 rounded-full border border-red text-red text-base font-medium hover:bg-red hover:text-white transition-all duration-300">
                Читать статью
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}