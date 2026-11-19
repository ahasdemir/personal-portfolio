import Link from 'next/link'
import { ReactNode } from 'react'
import { cn } from 'app/lib/utils'

export function ArrowUpRightIcon({ className }: { className?: string }) {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('shrink-0', className)}
      aria-hidden="true"
    >
      <path
        d="M2.07102 11.3494L0.963068 10.2415L9.2017 1.98864H2.83807L2.85227 0.454545H11.8438V9.46023H10.2955L10.3097 3.09659L2.07102 11.3494Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function ArrowLeftIcon({ className }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('shrink-0', className)}
      aria-hidden="true"
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  )
}

export function PageHeader({
  title,
  description,
  action,
  className,
}: {
  title: string
  description?: string
  action?: ReactNode
  className?: string
}) {
  return (
    <header className={cn('mb-8', className)}>
      <div className="flex items-center justify-between gap-4">
        <h1 className="title text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
          {title}
        </h1>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      {description && (
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
          {description}
        </p>
      )}
    </header>
  )
}

export function SectionHeading({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <h2
      className={cn(
        'text-sm font-medium tracking-tight text-neutral-900 dark:text-neutral-100 pb-2 mb-4 border-b border-neutral-200 dark:border-neutral-800',
        className
      )}
    >
      {children}
    </h2>
  )
}

export function BackLink({
  href,
  children,
}: {
  href: string
  children: ReactNode
}) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1.5 text-sm text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors mb-6"
    >
      <ArrowLeftIcon className="transition-transform group-hover:-translate-x-0.5" />
      <span>{children}</span>
    </Link>
  )
}

export const actionButtonStyles = {
  primary:
    'inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md bg-neutral-900 text-neutral-100 dark:bg-neutral-100 dark:text-neutral-900 hover:opacity-85 transition-opacity',
  secondary:
    'inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors',
}

export function ActionLink({
  href,
  children,
  variant = 'secondary',
  external = false,
  download,
  className,
}: {
  href: string
  children: ReactNode
  variant?: 'primary' | 'secondary'
  external?: boolean
  download?: string | boolean
  className?: string
}) {
  const classes = cn(actionButtonStyles[variant], className)

  if (external || download) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        download={download}
        className={classes}
      >
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  )
}

export function Tag({
  children,
  active = false,
  onClick,
  className,
}: {
  children: ReactNode
  active?: boolean
  onClick?: () => void
  className?: string
}) {
  const baseClasses = cn(
    'inline-flex items-center px-2 py-0.5 text-xs rounded border transition-colors',
    active
      ? 'bg-neutral-900 text-neutral-100 border-neutral-900 dark:bg-neutral-100 dark:text-neutral-900 dark:border-neutral-100'
      : 'border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400',
    onClick &&
      !active &&
      'hover:border-neutral-400 dark:hover:border-neutral-600 hover:text-neutral-900 dark:hover:text-neutral-100 cursor-pointer',
    onClick && active && 'cursor-pointer',
    className
  )

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        className={baseClasses}
      >
        {children}
      </button>
    )
  }

  return <span className={baseClasses}>{children}</span>
}
