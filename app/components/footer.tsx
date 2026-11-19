import { ArrowUpRightIcon } from './ui'

const footerLinks = [
  { href: 'mailto:ahmet@hasdemir.me', label: 'mail' },
  { href: 'https://github.com/ahasdemir', label: 'github' },
  { href: 'https://linkedin.com/in/ahasdemir', label: 'linkedin' },
  { href: 'https://www.kaggle.com/ahmethasdemir', label: 'kaggle' },
  { href: 'https://twitter.com/ahmethsdemir', label: 'twitter' },
  { href: 'https://instagram.com/ahmethsdemir', label: 'instagram' },
  { href: '/rss', label: 'rss' },
]

export default function Footer() {
  return (
    <footer className="mt-16 pt-8 mb-16 border-t border-neutral-200 dark:border-neutral-800">
      <ul className="flex flex-row flex-wrap gap-x-4 gap-y-2 text-sm text-neutral-500 dark:text-neutral-400">
        {footerLinks.map(({ href, label }) => (
          <li key={label}>
            <a
              className="inline-flex items-center gap-1.5 transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
              rel="noopener noreferrer"
              target="_blank"
              href={href}
            >
              <ArrowUpRightIcon />
              <span>{label}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-xs text-neutral-500 dark:text-neutral-400">
        © {new Date().getFullYear()} MIT Licensed
      </p>
    </footer>
  )
}
