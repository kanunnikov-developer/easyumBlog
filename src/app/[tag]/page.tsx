// app/[tag]/page.tsx
import TagsGroup from '@/components/tags/TagsGroup'
import PostsList from '@/components/posts/PostsList'
import { getAllTags } from '@/lib/queries'

type Props = {
  params: Promise<{ tag: string }>
}

// Генерируем статические страницы для всех тегов
export async function generateStaticParams() {
  const tags = await getAllTags()
  return tags.map((tag) => ({
    tag: tag.slug,
  }))
}

export default async function TagPage({ params }: Props) {
  const { tag: tagSlug } = await params

  // Получаем полный объект тега по slug (чтобы взять красивое name)
  const allTags = await getAllTags()
  const currentTag = allTags.find((t) => t.slug === tagSlug)

  // Если тег не найден — можно показать 404, но пока просто fallback
  if (!currentTag) {
    return <div className="max-container mt-20">Категория не найдена</div>
  }

  return (
    <main className="min-h-screen pb-20">
      <div className="max-container">
        {/* Красивый заголовок с хэштегом */}
        <div className="w-full mt-12">
          <h1>
            Подборка статей на тему{' '}
            <span className="text-accent">
              #{currentTag.name}
            </span>
          </h1>
        </div>

        {/* Группа тегов */}
        <TagsGroup currentSlug={tagSlug} />

        {/* Список постов */}
        <PostsList tagSlug={tagSlug} />
      </div>
    </main>
  )
}