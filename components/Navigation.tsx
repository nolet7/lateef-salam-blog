'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { githubProfile } from '@/lib/portfolio'

const links = [
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Writing' },
  { href: '/contact', label: 'Contact' },
]

export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav aria-label="Main navigation" className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4 sm:px-8">
        <Link href="/" className="font-bold text-slate-950">Lateef Salam</Link>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-6">
          {links.map(({ href, label }) => {
            const active = pathname === href || pathname?.startsWith(href + '/')
            return (
              <Link key={href} href={href} aria-current={active ? 'page' : undefined}
                className={active ? 'text-sm font-semibold text-teal-800 underline underline-offset-4' : 'text-sm font-medium text-slate-600 hover:text-slate-950'}>
                {label}
              </Link>
            )
          })}
          <a href={githubProfile} className="text-sm font-medium text-slate-600 hover:text-slate-950">GitHub</a>
        </div>
      </div>
    </nav>
  )
}
