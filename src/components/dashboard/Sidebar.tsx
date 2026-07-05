import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Globe,
  Sparkles,
  LayoutTemplate,
  BarChart3,
  Users,
  Mail,
  Store,
  FileText,
  Settings,
  HelpCircle,
  ChevronRight,
} from 'lucide-react'
import { Logo } from '../ui/Logo'
import { cn } from '../../lib/utils'

const nav = [
  { group: 'Overview', items: [
    { label: 'Dashboard', icon: LayoutDashboard, to: '/dashboard' },
    { label: 'Analytics', icon: BarChart3, to: '/dashboard/analytics' },
  ]},
  { group: 'Build', items: [
    { label: 'My sites', icon: Globe, to: '/dashboard/sites' },
    { label: 'AI Builder', icon: Sparkles, to: '/dashboard/builder' },
    { label: 'Templates', icon: LayoutTemplate, to: '/dashboard/templates' },
    { label: 'Blog / CMS', icon: FileText, to: '/dashboard/blog' },
  ]},
  { group: 'Grow', items: [
    { label: 'CRM', icon: Users, to: '/dashboard/crm' },
    { label: 'Marketing', icon: Mail, to: '/dashboard/marketing' },
    { label: 'Store', icon: Store, to: '/dashboard/store' },
  ]},
]

const bottomNav = [
  { label: 'Settings', icon: Settings, to: '/dashboard/settings' },
  { label: 'Help & support', icon: HelpCircle, to: '/dashboard/help' },
]

export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const location = useLocation()

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-ink-950/70 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden
        />
      )}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 w-64 transform border-r border-ink-800 bg-ink-950/95 backdrop-blur-xl transition-transform duration-300 lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex h-16 items-center border-b border-ink-800 px-5">
          <Logo />
        </div>

        <nav className="flex h-[calc(100vh-4rem)] flex-col overflow-y-auto px-3 py-4">
          <div className="flex-1 space-y-6">
            {nav.map((section) => (
              <div key={section.group}>
                <div className="px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-500">
                  {section.group}
                </div>
                <ul className="mt-2 space-y-0.5">
                  {section.items.map((item) => {
                    const active = location.pathname === item.to
                    return (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          onClick={onClose}
                          className={cn(
                            'group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
                            active
                              ? 'bg-brand-500/10 text-brand-300'
                              : 'text-ink-300 hover:bg-ink-800/60 hover:text-white',
                          )}
                        >
                          <item.icon className={cn('h-4 w-4', active ? 'text-brand-400' : 'text-ink-400 group-hover:text-ink-200')} />
                          {item.label}
                          {active && <ChevronRight className="ml-auto h-4 w-4" />}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>

          <div className="space-y-0.5 border-t border-ink-800 pt-3">
            {bottomNav.map((item) => {
              const active = location.pathname === item.to
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={onClose}
                  className={cn(
                    'group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
                    active
                      ? 'bg-brand-500/10 text-brand-300'
                      : 'text-ink-300 hover:bg-ink-800/60 hover:text-white',
                  )}
                >
                  <item.icon className="h-4 w-4 text-ink-400 group-hover:text-ink-200" />
                  {item.label}
                </Link>
              )
            })}
          </div>

          <div className="mt-4 rounded-xl border border-brand-500/30 bg-gradient-to-br from-brand-500/10 to-ink-900 p-4">
            <div className="text-xs font-semibold text-white">AI credits</div>
            <div className="mt-1 flex items-end justify-between">
              <span className="font-display text-2xl font-bold text-white">342</span>
              <span className="text-xs text-ink-400">/ 500</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink-800">
              <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-brand-500 to-accent-500" />
            </div>
            <button className="btn-secondary mt-3 w-full py-2 text-xs">Buy more credits</button>
          </div>
        </nav>
      </aside>
    </>
  )
}
