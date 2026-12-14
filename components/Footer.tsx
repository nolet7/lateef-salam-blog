import Link from 'next/link'
import { githubProfile } from '@/lib/portfolio'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    { href: '/blog', label: 'Writing' },
    { href: '/projects', label: 'Projects' },
    { href: '/about', label: 'About' },
    { href: githubProfile, label: 'GitHub' },
    { href: '/admin/login', label: 'Admin' },
  ]

  return (
    <footer className="border-t border-gray-200 mt-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <p className="text-xl font-bold text-black mb-2">Lateef Salam</p>
            <p className="text-sm text-gray-500">
              © {currentYear} All rights reserved
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-5 sm:gap-8">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-black transition-colors"
                {...(link.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
