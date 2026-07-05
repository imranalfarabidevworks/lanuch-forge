import { useState, useRef, useEffect } from 'react'
import { Menu, Search, Bell, Plus, ArrowLeft, LogOut, User as UserIcon, Settings, CreditCard } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export function Topbar({ onMenuClick, title }: { onMenuClick: () => void; title: string }) {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const initials = getInitials(user?.user_metadata?.full_name || user?.email || 'U')
  const displayName = user?.user_metadata?.full_name || (user?.email?.split('@')[0] ?? 'User')

  const handleSignOut = async () => {
    setMenuOpen(false)
    await signOut()
    navigate('/login', { replace: true })
  }

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-ink-800 bg-ink-950/80 px-4 backdrop-blur-xl sm:px-6">
      <button
        onClick={onMenuClick}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-300 hover:bg-ink-800 hover:text-white lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="hidden items-center gap-2 text-sm text-ink-400 sm:flex">
        <Link to="/" className="inline-flex items-center gap-1.5 hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to site
        </Link>
        <span className="text-ink-700">/</span>
        <span className="text-white">{title}</span>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <div className="hidden items-center gap-2 rounded-lg border border-ink-800 bg-ink-900/60 px-3 py-2 text-sm text-ink-400 md:flex">
          <Search className="h-4 w-4" />
          <input
            type="text"
            placeholder="Search sites, templates, contacts…"
            className="w-48 bg-transparent text-ink-200 placeholder:text-ink-500 focus:outline-none"
          />
          <kbd className="rounded border border-ink-700 bg-ink-800 px-1.5 py-0.5 text-[10px] text-ink-400">⌘K</kbd>
        </div>

        <button
          className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-300 hover:bg-ink-800 hover:text-white"
          aria-label="Notifications"
        >
          <Bell className="h-4.5 w-4.5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-brand-400 ring-2 ring-ink-950" />
        </button>

        <button
          onClick={() => navigate('/checkout?plan=pro')}
          className="btn-primary hidden sm:inline-flex"
        >
          <Plus className="h-4 w-4" />
          Upgrade
        </button>

        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="flex items-center gap-2 rounded-lg border border-ink-800 bg-ink-900/60 p-1 pr-2 transition-colors hover:border-ink-700"
            aria-label="Account menu"
            aria-expanded={menuOpen}
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-brand-400 to-accent-500 text-xs font-bold text-ink-950">
              {initials}
            </span>
            <div className="hidden text-left sm:block">
              <div className="max-w-[140px] truncate text-xs font-semibold text-white">{displayName}</div>
              <div className="text-[10px] text-ink-500">Pro plan</div>
            </div>
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-12 w-64 overflow-hidden rounded-xl border border-ink-800 bg-ink-900/95 shadow-card backdrop-blur-xl">
              <div className="border-b border-ink-800 p-4">
                <div className="text-xs text-ink-500">Signed in as</div>
                <div className="mt-0.5 truncate text-sm font-medium text-white">{user?.email}</div>
              </div>
              <div className="p-1.5">
                <Link
                  to="/dashboard/settings"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-ink-200 hover:bg-ink-800 hover:text-white"
                >
                  <UserIcon className="h-4 w-4" />
                  Profile
                </Link>
                <Link
                  to="/checkout"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-ink-200 hover:bg-ink-800 hover:text-white"
                >
                  <CreditCard className="h-4 w-4" />
                  Billing & plans
                </Link>
                <Link
                  to="/dashboard/settings"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-ink-200 hover:bg-ink-800 hover:text-white"
                >
                  <Settings className="h-4 w-4" />
                  Settings
                </Link>
              </div>
              <div className="border-t border-ink-800 p-1.5">
                <button
                  onClick={handleSignOut}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-red-300 hover:bg-red-500/10"
                >
                  <LogOut className="h-4 w-4" />
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

function getInitials(name: string): string {
  const parts = name.trim().split(/[\s@._-]+/).filter(Boolean)
  if (parts.length === 0) return 'U'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[1][0]).toUpperCase()
}
