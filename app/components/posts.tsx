import Link from 'next/link'
import { formatDate, getBlogPosts } from 'app/blog/utils'

export function BlogPosts() {
  let allBlogs = getBlogPosts()

  return (
    <div className="space-y-3">
      {allBlogs
        .sort((a, b) => {
          if (
            new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt)
          ) {
            return -1
          }
          return 1
        })
        .map((post) => (
          <Link
            key={post.slug}
            className="group block py-0.5"
            href={`/blog/${post.slug}`}
          >
            <div className="grid grid-cols-[105px_minmax(0,1fr)] gap-4 items-baseline">
              <p className="text-xs whitespace-pre-line text-neutral-500 dark:text-neutral-400 tabular-nums leading-snug">
                {formatDate(post.metadata.publishedAt, false, true)}
              </p>
              <p className="min-w-0 text-sm text-neutral-900 dark:text-neutral-100 group-hover:text-neutral-500 dark:group-hover:text-neutral-400 transition-colors tracking-tight leading-snug text-pretty">
                {post.metadata.title}
              </p>
            </div>
          </Link>
        ))}
    </div>
  )
}
