import { ActionLink, PageHeader } from 'app/components/ui'

export default function NotFound() {
  return (
    <section className="py-12">
      <PageHeader
        title="404 — Page not found"
        description="The page you are looking for does not exist or has been moved."
        className="mb-6"
      />
      <ActionLink href="/" variant="primary">
        Back to home
      </ActionLink>
    </section>
  )
}
