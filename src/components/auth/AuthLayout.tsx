import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { Logo } from '../ui/Logo'
import { Check } from 'lucide-react'

const benefits = [
  'AI website builder — describe it, ship it',
  'Free 14-day trial — no credit card required',
  'Cancel anytime, keep your work',
]

export function AuthLayout({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string
  subtitle: string
  children: ReactNode
  footer: ReactNode
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden border-r border-ink-800 bg-ink-950 p-10 lg:flex">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute inset-x-0 top-0 h-96 bg-radial-fade" />
        <div className="relative">
          <Logo />
        </div>
        <div className="relative">
          <h2 className="font-display text-3xl font-bold leading-tight text-white">
            Build, launch & grow <br />
            <span className="text-gradient">with AI.</span>
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-400">
            LaunchForge AI is the all-in-one platform to design, publish, and scale
            professional websites — without writing code.
          </p>
          <ul className="mt-8 space-y-3">
            {benefits.map((b) => (
              <li key={b} className="flex items-start gap-3 text-sm text-ink-200">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-brand-400">
                  <Check className="h-3 w-3" />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative text-xs text-ink-500">
          &copy; {new Date().getFullYear()} LaunchForge AI, Inc. All rights reserved.
        </div>
      </div>

      <div className="flex flex-col bg-ink-950">
        <div className="flex items-center justify-between p-5 lg:hidden">
          <Logo />
          <Link to="/" className="text-xs text-ink-400 hover:text-white">
            Back to site
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center px-5 py-10 sm:px-8">
          <div className="w-full max-w-md">
            <div className="mb-8">
              <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">{title}</h1>
              <p className="mt-2 text-sm text-ink-400">{subtitle}</p>
            </div>
            {children}
            <div className="mt-6 text-center text-sm text-ink-400">{footer}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
