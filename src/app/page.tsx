// app/page.tsx
import PostsList from '@/components/posts/PostsList'
import TagsGroup from '@/components/tags/TagsGroup'

export default async function Home() {
  return (
    <main className="min-h-screen pb-20">
      <div className="max-container">
        <div className='w-full mt-12'>
          <h1><span className='text-accent'>Все статьи </span>нашего блога</h1>
        </div>
        <TagsGroup currentSlug="all" />
        <PostsList tagSlug="all" />
      </div>
    </main>
  )
}