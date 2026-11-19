export default function Loading() {
  return (
    <section
      className="space-y-6 animate-pulse"
      role="status"
      aria-busy="true"
      aria-label="Loading project details"
    >
      <div
        className="h-4 bg-neutral-100 dark:bg-neutral-900 rounded w-20"
        aria-hidden="true"
      />
      <div className="space-y-2" aria-hidden="true">
        <div className="h-7 bg-neutral-100 dark:bg-neutral-900 rounded w-1/2" />
        <div className="h-4 bg-neutral-100 dark:bg-neutral-900 rounded w-3/4" />
      </div>
      <div
        className="aspect-video bg-neutral-100 dark:bg-neutral-900 rounded-md border border-neutral-200 dark:border-neutral-800"
        aria-hidden="true"
      />
      <div className="space-y-2" aria-hidden="true">
        <div className="h-4 bg-neutral-100 dark:bg-neutral-900 rounded" />
        <div className="h-4 bg-neutral-100 dark:bg-neutral-900 rounded w-2/3" />
      </div>
    </section>
  )
}
