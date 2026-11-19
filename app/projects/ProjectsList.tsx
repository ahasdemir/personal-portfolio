'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { projects } from './data'
import { ArrowUpRightIcon, PageHeader, Tag } from 'app/components/ui'

export default function ProjectsList() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTag, setSelectedTag] = useState<string | null>(null)

  const allTags = Array.from(new Set(projects.flatMap((project) => project.tags)))

  const filteredProjects = projects.filter((project) => {
    const query = searchQuery.trim().toLowerCase()
    const matchesSearch =
      !query ||
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query)
    const matchesTag = !selectedTag || project.tags.includes(selectedTag)
    return matchesSearch && matchesTag
  })

  return (
    <section>
      <PageHeader
        title="Projects"
        description="Selected software, quantitative finance tools, and experiments."
      />

      <div className="mb-8 space-y-3">
        <input
          type="text"
          placeholder="Filter projects..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-3 py-1.5 text-sm rounded-md border border-neutral-200 dark:border-neutral-800 bg-transparent text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:outline-none focus:border-neutral-400 dark:focus:border-neutral-600 transition-colors"
          aria-label="Filter projects"
        />

        <div className="flex flex-wrap gap-1.5">
          <Tag active={selectedTag === null} onClick={() => setSelectedTag(null)}>
            All
          </Tag>
          {allTags.map((tag) => (
            <Tag
              key={tag}
              active={selectedTag === tag}
              onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
            >
              {tag}
            </Tag>
          ))}
        </div>
      </div>

      {filteredProjects.length > 0 ? (
        <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
          {filteredProjects.map((project) => {
            const hasDistinctDemo =
              Boolean(project.demoUrl) && project.demoUrl !== project.githubUrl

            return (
              <article
                key={project.id}
                className="py-5 first:pt-0 last:pb-0 flex flex-col sm:flex-row gap-4"
              >
                <Link
                  href={`/projects/${project.id}`}
                  className="relative w-full sm:w-36 h-40 sm:h-24 rounded-md overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 shrink-0 block"
                  aria-label={`View details for ${project.title}`}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 144px"
                  />
                </Link>

                <div className="flex flex-col flex-1 min-w-0">
                  <div className="flex items-baseline justify-between gap-3">
                    <Link
                      href={`/projects/${project.id}`}
                      className="text-sm font-medium text-neutral-900 dark:text-neutral-100 hover:text-neutral-500 dark:hover:text-neutral-400 transition-colors tracking-tight"
                    >
                      {project.title}
                    </Link>

                    <div className="flex items-center gap-3 text-xs text-neutral-500 dark:text-neutral-400 shrink-0">
                      {hasDistinctDemo && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
                          aria-label={`Visit ${project.title} demo`}
                        >
                          <span>Demo</span>
                          <ArrowUpRightIcon />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
                          aria-label={`Visit ${project.title} source code`}
                        >
                          <span>Code</span>
                          <ArrowUpRightIcon />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-2">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {project.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <p className="py-8 text-sm text-neutral-500 dark:text-neutral-400">
          No projects found matching your filter.
        </p>
      )}
    </section>
  )
}
