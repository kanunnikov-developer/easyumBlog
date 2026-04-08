// components/posts/PostsList.tsx
import { getPosts } from '@/lib/queries'
import PostCardLarge from './PostCardLarge'
import PostCardSmall from './PostCardSmall'

type PostsListProps = {
  tagSlug?: string
}

export default async function PostsList({ tagSlug = 'all' }: PostsListProps) {
  const posts = await getPosts(tagSlug)

  return (
    <div className="mt-14">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {posts.map((post, index) => {
          const isLarge = index % 3 === 0   // 0, 3, 6, 9... — большие

          if (isLarge) {
            return (
              <div key={post.id} className="lg:col-span-2">
                <PostCardLarge post={post} tagSlug={tagSlug} />
              </div>
            )
          }

          return (
            <PostCardSmall 
              key={post.id} 
              post={post} 
              tagSlug={tagSlug} 
            />
          )
        })}
      </div>

      {posts.length === 0 && (
        <p className="text-center text-dark/60 py-20">
          В этой категории пока нет статей
        </p>
      )}
    </div>
  )
}