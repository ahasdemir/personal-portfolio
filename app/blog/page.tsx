import { BlogPosts } from 'app/components/posts'
import { PageHeader } from 'app/components/ui'

export const metadata = {
  title: 'Blog',
  description: 'Read my blog.',
}

export default function Page() {
  return (
    <section>
      <PageHeader title="Blog" />
      <BlogPosts />
    </section>
  )
}
