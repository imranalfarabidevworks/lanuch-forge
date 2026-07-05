import { Link } from 'react-router-dom'
import { Logo } from '../ui/Logo'
import { Github, Twitter, Linkedin, Youtube } from 'lucide-react'

const footerNav = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '/#features' },
      { label: 'Modules', href: '/#modules' },
      { label: 'Pricing', href: '/#pricing' },
      { label: 'Dashboard', href: '/dashboard' },
      { label: 'Templates', href: '/#showcase' },
    ],
  },
  {
    title: 'Use cases',
    links: [
      { label: 'Portfolio', href: '/#modules' },
      { label: 'Business', href: '/#modules' },
      { label: 'Landing pages', href: '/#modules' },
      { label: 'E-commerce', href: '/#modules' },
      { label: 'Agencies', href: '/#modules' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/#' },
      { label: 'Blog', href: '/#' },
      { label: 'Careers', href: '/#' },
      { label: 'Press', href: '/#contact' },
      { label: 'Contact', href: '/#contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Documentation', href: '/#' },
      { label: 'API reference', href: '/#' },
      { label: 'Community', href: '/#' },
      { label: 'Status', href: '/#' },
      { label: 'Changelog', href: '/#' },
    ],
  },
]

const socials = [
  { icon: Twitter, href: '/#', label: 'Twitter' },
  { icon: Github, href: '/#', label: 'GitHub' },
  { icon: Linkedin, href: '/#', label: 'LinkedIn' },
  { icon: Youtube, href: '/#', label: 'YouTube' },
]

export function Footer() {
  return (
    <footer className="relative border-t border-ink-800 bg-ink-950">
      <div className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-ink-400">
              The all-in-one AI-native platform to build, launch, and grow a world-class digital presence — without code.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ink-800 text-ink-400 transition-colors hover:border-ink-700 hover:text-white"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {footerNav.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-200">{col.title}</h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-ink-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-ink-800 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-ink-500">
            &copy; {new Date().getFullYear()} LaunchForge AI, Inc. All rights reserved.Developed By Imran AL Farabi
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-500">
            <Link to="/#" className="hover:text-ink-200">Privacy</Link>
            <Link to="/#" className="hover:text-ink-200">Terms</Link>
            <Link to="/#" className="hover:text-ink-200">Security</Link>
            <Link to="/#" className="hover:text-ink-200">DPA</Link>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-brand-400 animate-pulse-soft" />
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
