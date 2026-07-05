import { Link } from 'react-router-dom'

export function Logo({ className = '', showText = true }: { className?: string; showText?: boolean }) {
  return (
    <Link to="/" className={`group inline-flex items-center gap-2.5 ${className}`} aria-label="LaunchForge AI home">
      <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-glow transition-transform duration-300 group-hover:scale-105">
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-ink-950">
          <path
            d="M7 17V7h5a4 4 0 0 1 0 8H9"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="17" cy="8" r="1.6" fill="currentColor" />
        </svg>
        <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-accent-400 ring-2 ring-ink-950" />
      </span>
      {showText && (
        <span className="font-display text-lg font-bold tracking-tight text-white">
          LaunchForge<span className="text-brand-400"> AI</span>
        </span>
      )}
    </Link>
  )
}
