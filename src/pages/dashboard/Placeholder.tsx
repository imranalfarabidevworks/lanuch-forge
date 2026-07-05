import { DashboardLayout } from '../../components/dashboard/DashboardLayout'
import { type LucideIcon, Sparkles, Mail, Store, FileText, Settings, HelpCircle } from 'lucide-react'

const meta: Record<string, { title: string; desc: string; icon: LucideIcon }> = {
  marketing: { title: 'Marketing', desc: 'Email campaigns, automations, and segmentation.', icon: Mail },
  store: { title: 'Store', desc: 'Products, orders, and inventory — powered by Stripe.', icon: Store },
  blog: { title: 'Blog / CMS', desc: 'AI-assisted writing, SEO scoring, and RSS.', icon: FileText },
  settings: { title: 'Settings', desc: 'Workspace, billing, integrations, and team.', icon: Settings },
  help: { title: 'Help & support', desc: 'Docs, live chat, and status.', icon: HelpCircle },
}

export function Placeholder({ section }: { section: keyof typeof meta }) {
  const m = meta[section]
  return (
    <DashboardLayout title={m.title}>
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">{m.title}</h1>
        <p className="mt-1 text-sm text-ink-400">{m.desc}</p>
      </div>
      <div className="card flex min-h-[400px] flex-col items-center justify-center p-10 text-center">
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-500/30 bg-brand-500/10 text-brand-300">
          <m.icon className="h-7 w-7" />
        </span>
        <h3 className="h4 mt-5">Coming soon in the private beta</h3>
        <p className="mt-2 max-w-sm text-sm text-ink-400">
          This module is part of LaunchForge AI v1.0. Join the waitlist to get early access as we roll it out.
        </p>
        <a href="/#waitlist" className="btn-primary mt-6">
          <Sparkles className="h-4 w-4" />
          Join the waitlist
        </a>
      </div>
    </DashboardLayout>
  )
}
