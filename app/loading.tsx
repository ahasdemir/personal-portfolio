export default function Loading() {
  return (
    <div className="py-24 flex items-center justify-center">
      <div
        className="animate-spin rounded-full h-5 w-5 border-2 border-neutral-200 dark:border-neutral-800 border-t-neutral-900 dark:border-t-neutral-100"
        role="status"
        aria-label="Loading"
      >
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  )
}
