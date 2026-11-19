import { BlogPosts } from 'app/components/posts'
import { SectionHeading } from 'app/components/ui'
import Image from 'next/image'

export default function Page() {
  return (
    <section>
      <header className="mb-12">
        <div className="flex items-center justify-between gap-6 mb-5">
          <div>
            <h1 className="title text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
              Ahmet Hasdemir
            </h1>
            <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
              Economics &amp; Mathematics · Quantitative Finance
            </p>
          </div>
          <div className="w-16 h-16 sm:w-20 sm:h-20 relative rounded-full overflow-hidden border border-neutral-200 dark:border-neutral-800 shrink-0">
            <Image
              src="/foto.webp"
              alt="Ahmet Hasdemir"
              fill
              sizes="80px"
              className="object-cover"
              priority
            />
          </div>
        </div>
        <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
          An Economics Junior at Hacettepe University minoring in Mathematics,
          specializing in quantitative finance, econometric modeling, and
          machine learning. Actively bridges macroeconomic theory with
          algorithmic architecture by building derivatives pricing engines and
          automated risk management systems.
        </p>
      </header>

      <div>
        <SectionHeading>Latest Posts</SectionHeading>
        <BlogPosts />
      </div>
    </section>
  )
}
