import Image from 'next/image'
import { notFound } from 'next/navigation'
import { projects } from '../data'
import {
  ActionLink,
  ArrowUpRightIcon,
  BackLink,
  PageHeader,
  SectionHeading,
  Tag,
} from 'app/components/ui'

export function generateMetadata({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id === params.id)

  if (!project) {
    return {
      title: 'Project Not Found',
    }
  }

  return {
    title: project.title,
    description: project.description,
  }
}

export default function ProjectPage({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id === params.id)

  if (!project) {
    notFound()
  }

  const hasDistinctDemo =
    Boolean(project.demoUrl) && project.demoUrl !== project.githubUrl

  const blocks = project.fullDescription
    .trim()
    .split(/\n\s*\n/)
    .map((block) => block.split('\n').map((line) => line.trim()).filter(Boolean))

  return (
    <section>
      <BackLink href="/projects">Projects</BackLink>

      <PageHeader
        title={project.title}
        description={project.description}
        className="mb-6"
      />

      <div className="flex flex-wrap gap-2 mb-8">
        {hasDistinctDemo && (
          <ActionLink href={project.demoUrl} variant="primary" external>
            <span>Live Demo</span>
            <ArrowUpRightIcon />
          </ActionLink>
        )}
        {project.githubUrl && (
          <ActionLink
            href={project.githubUrl}
            variant={hasDistinctDemo ? 'secondary' : 'primary'}
            external
          >
            <span>View Code</span>
            <ArrowUpRightIcon />
          </ActionLink>
        )}
      </div>

      <div className="w-full aspect-video relative mb-10 bg-neutral-100 dark:bg-neutral-900 rounded-md overflow-hidden border border-neutral-200 dark:border-neutral-800">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 640px) 100vw, 576px"
          className="object-cover"
          priority
        />
      </div>

      <div className="space-y-10">
        <div>
          <SectionHeading>Overview</SectionHeading>
          <div className="space-y-4 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
            {blocks.map((lines, idx) => {
              const bullets = lines.filter((line) => line.startsWith('- '))
              if (bullets.length > 0) {
                const intro = lines.filter((line) => !line.startsWith('- '))
                return (
                  <div key={idx} className="space-y-2">
                    {intro.length > 0 && <p>{intro.join(' ')}</p>}
                    <ul className="list-disc pl-5 space-y-1.5">
                      {bullets.map((item, itemIdx) => (
                        <li key={itemIdx}>{item.slice(2)}</li>
                      ))}
                    </ul>
                  </div>
                )
              }

              return <p key={idx}>{lines.join(' ')}</p>
            })}
          </div>
        </div>

        <div>
          <SectionHeading>Key Features</SectionHeading>
          <ul className="list-disc pl-5 text-sm text-neutral-700 dark:text-neutral-300 space-y-1.5 leading-relaxed">
            {project.features.map((feature, idx) => (
              <li key={idx}>{feature}</li>
            ))}
          </ul>
        </div>

        <div>
          <SectionHeading>Technologies</SectionHeading>
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
