import { DashboardLayout } from '../../components/dashboard/DashboardLayout'
import { Users, Mail, Phone, Plus, Search, MoreVertical, Star, Filter } from 'lucide-react'

const contacts = [
  { name: 'Sarah Kim', email: 'sarah@acme.co', company: 'Acme Inc.', status: 'Lead', value: '$4,200', starred: true, initials: 'SK', color: 'from-brand-400 to-accent-500' },
  { name: 'James Whitfield', email: 'james@northwind.com', company: 'Northwind', status: 'Qualified', value: '$12,000', starred: true, initials: 'JW', color: 'from-accent-400 to-gold-500' },
  { name: 'Priya Raman', email: 'priya@designstudio.io', company: 'Design Studio', status: 'Proposal', value: '$8,500', starred: false, initials: 'PR', color: 'from-gold-400 to-brand-500' },
  { name: 'Tom Becker', email: 'tom@atlasagency.com', company: 'Atlas Agency', status: 'Won', value: '$24,000', starred: true, initials: 'TB', color: 'from-brand-500 to-accent-400' },
  { name: 'Maya Chen', email: 'maya@studionorth.design', company: 'Studio North', status: 'Lead', value: '$2,800', starred: false, initials: 'MC', color: 'from-accent-500 to-gold-400' },
  { name: 'Daniel Okafor', email: 'daniel@helixhealth.io', company: 'Helix Health', status: 'Qualified', value: '$15,400', starred: false, initials: 'DO', color: 'from-gold-500 to-brand-400' },
]

const stages = [
  { name: 'Lead', count: 142, value: '$48,200', color: 'bg-ink-600' },
  { name: 'Qualified', count: 64, value: '$112,400', color: 'bg-accent-500' },
  { name: 'Proposal', count: 28, value: '$84,200', color: 'bg-gold-500' },
  { name: 'Won', count: 18, value: '$142,800', color: 'bg-brand-500' },
]

const statusMap: Record<string, string> = {
  Lead: 'bg-ink-700/40 text-ink-300 border-ink-600',
  Qualified: 'bg-accent-500/15 text-accent-300 border-accent-500/30',
  Proposal: 'bg-gold-500/15 text-gold-300 border-gold-500/30',
  Won: 'bg-brand-500/15 text-brand-300 border-brand-500/30',
}

export function CRM() {
  return (
    <DashboardLayout title="CRM">
      <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">CRM</h1>
          <p className="mt-1 text-sm text-ink-400">1,847 contacts · $387,600 in pipeline</p>
        </div>
        <button className="btn-primary">
          <Plus className="h-4 w-4" />
          Add contact
        </button>
      </div>

      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((s) => (
          <div key={s.name} className="card p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-ink-400">{s.name}</span>
              <span className={`h-2 w-2 rounded-full ${s.color}`} />
            </div>
            <div className="mt-2 flex items-end justify-between">
              <span className="font-display text-2xl font-bold text-white">{s.count}</span>
              <span className="text-xs text-ink-400">{s.value}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mb-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2 rounded-lg border border-ink-800 bg-ink-900/60 px-3 py-2 text-sm">
          <Search className="h-4 w-4 text-ink-400" />
          <input
            type="text"
            placeholder="Search contacts…"
            className="w-56 bg-transparent text-ink-200 placeholder:text-ink-500 focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-ghost text-xs">
            <Filter className="h-3.5 w-3.5" />
            Filter
          </button>
          <button className="btn-ghost text-xs">
            <Mail className="h-3.5 w-3.5" />
            Email all
          </button>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-ink-800 text-xs uppercase tracking-wider text-ink-500">
              <tr>
                <th className="px-5 py-3 font-medium">Contact</th>
                <th className="px-5 py-3 font-medium">Company</th>
                <th className="px-5 py-3 font-medium">Stage</th>
                <th className="px-5 py-3 font-medium">Value</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-800">
              {contacts.map((c) => (
                <tr key={c.email} className="transition-colors hover:bg-ink-900/60">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span className={`relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br ${c.color} text-xs font-bold text-ink-950`}>
                        {c.initials}
                        {c.starred && (
                          <span className="absolute -right-1 -top-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-gold-500 text-ink-950">
                            <Star className="h-2.5 w-2.5 fill-current" />
                          </span>
                        )}
                      </span>
                      <div>
                        <div className="font-medium text-white">{c.name}</div>
                        <div className="text-xs text-ink-500">{c.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-ink-200">{c.company}</td>
                  <td className="px-5 py-4">
                    <span className={`badge ${statusMap[c.status]}`}>{c.status}</span>
                  </td>
                  <td className="px-5 py-4 font-medium text-white">{c.value}</td>
                  <td className="px-5 py-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button className="btn-ghost px-2 py-1.5" aria-label="Email">
                        <Mail className="h-3.5 w-3.5" />
                      </button>
                      <button className="btn-ghost px-2 py-1.5" aria-label="Call">
                        <Phone className="h-3.5 w-3.5" />
                      </button>
                      <button className="btn-ghost px-2 py-1.5" aria-label="More">
                        <MoreVertical className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 card p-5">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-brand-500/30 bg-brand-500/10 text-brand-300">
            <Users className="h-4.5 w-4.5" />
          </span>
          <div>
            <h3 className="font-display text-base font-semibold text-white">Marketing automation</h3>
            <p className="text-xs text-ink-400">3 active campaigns · 240 contacts emailed this week</p>
          </div>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            { name: 'Welcome series', sent: 240, open: '62%', color: 'brand' },
            { name: 'Re-engagement', sent: 180, open: '48%', color: 'accent' },
            { name: 'Product launch', sent: 420, open: '71%', color: 'gold' },
          ].map((c) => (
            <div key={c.name} className="rounded-xl border border-ink-800 bg-ink-900/60 p-4">
              <div className="text-sm font-semibold text-white">{c.name}</div>
              <div className="mt-2 flex items-center justify-between text-xs text-ink-400">
                <span>{c.sent} sent</span>
                <span>{c.open} open rate</span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink-800">
                <div
                  className={`h-full rounded-full ${
                    c.color === 'brand' ? 'bg-brand-500' : c.color === 'accent' ? 'bg-accent-500' : 'bg-gold-500'
                  }`}
                  style={{ width: c.open }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
