// components/tags/TagsGroup.tsx
import Tag from './Tag'
import { getAllTags } from '@/lib/queries'

type TagsGroupProps = {
  currentSlug?: string
}

export default async function TagsGroup({ currentSlug = 'all' }: TagsGroupProps) {
  const tags = await getAllTags()

  return (
    <div className="mt-10 flex gap-2 overflow-x-auto scrollbar-hide">
      {tags.map((tag) => (
        <Tag
          key={tag.id}
          name={tag.name}
          slug={tag.slug}
          variant={tag.slug === currentSlug ? 'active' : 'default'}
        />
      ))}
    </div>
  )
}