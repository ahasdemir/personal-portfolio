import { notFound } from 'next/navigation'
import { CustomMDX } from 'app/components/mdx'
import { formatDate, getBlogPosts } from 'app/blog/utils'
import { baseUrl } from 'app/sitemap'
import { Metadata } from 'next'
import { BackLink, SectionHeading } from 'app/components/ui'

type BlogPageParams = { params: { slug: string } }

export async function generateStaticParams() {
  let posts = getBlogPosts()

  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export function generateMetadata({
  params,
}: BlogPageParams): Metadata | undefined {
  let post = getBlogPosts().find((post) => post.slug === params.slug)
  if (!post) {
    return
  }

  let {
    title,
    publishedAt: publishedTime,
    summary: description,
    image,
  } = post.metadata
  let ogImage = image
    ? image
    : `${baseUrl}/og?title=${encodeURIComponent(title)}`

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      publishedTime,
      url: `${baseUrl}/blog/${post.slug}`,
      images: [
        {
          url: ogImage,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  }
}

export default function Blog({ params }: BlogPageParams) {
  let post = getBlogPosts().find((post) => post.slug === params.slug)

  if (!post) {
    notFound()
  }

  return (
    <section>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.metadata.title,
            datePublished: post.metadata.publishedAt,
            dateModified: post.metadata.publishedAt,
            description: post.metadata.summary,
            image: post.metadata.image
              ? `${baseUrl}${post.metadata.image}`
              : `/og?title=${encodeURIComponent(post.metadata.title)}`,
            url: `${baseUrl}/blog/${post.slug}`,
            author: {
              '@type': 'Person',
              name: 'Ahmet Hasdemir',
            },
          }),
        }}
      />
      <BackLink href="/blog">Blog</BackLink>
      <header className="mb-8">
        <h1 className="title text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
          {post.metadata.title}
        </h1>
        <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
          {formatDate(post.metadata.publishedAt)}
        </p>
      </header>
      <article className="prose text-sm">
        <CustomMDX source={post.content} />
      </article>
      <div className="mt-12">
        <SectionHeading>Newsletter</SectionHeading>
        <div className="flex justify-center overflow-hidden max-w-full">
          <iframe
            src="https://ahmethasdemir.substack.com/embed"
            width="100%"
            height="320"
            className="max-w-[480px] rounded-md border border-neutral-200 dark:border-neutral-800 dark:invert dark:grayscale"
            style={{ background: 'transparent' }}
            frameBorder="0"
            scrolling="no"
            title="Substack newsletter subscription"
          />
        </div>
      </div>
    </section>
  )
}
