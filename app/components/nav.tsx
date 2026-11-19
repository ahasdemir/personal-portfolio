'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from 'app/lib/utils'

const navItems = {
  '/': {
    name: 'home',
  },
  '/blog': {
    name: 'blog',
  },
  '/projects': {
    name: 'projects',
  },
  '/resume': {
    name: 'resume',
  },
}

export function Navbar() {
  const pathname = usePathname()

  return (
    <aside className="-ml-2 mb-12 tracking-tight">
      <nav
        className="flex flex-row items-center relative px-0 pb-0 md:overflow-auto scroll-pr-6"
        id="nav"
        aria-label="Primary"
      >
        <div className="flex flex-row gap-1">
          {Object.entries(navItems).map(([path, { name }]) => {
            const isActive =
              path === '/' ? pathname === '/' : pathname.startsWith(path)

            return (
              <Link
                key={path}
                href={path}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'text-sm transition-colors flex items-center relative py-1 px-2',
                  isActive
                    ? 'text-neutral-900 dark:text-neutral-100 font-medium'
                    : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
                )}
              >
                {name}
              </Link>
            )
          })}
        </div>
      </nav>
    </aside>
  )
}
