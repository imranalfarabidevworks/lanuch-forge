import { DashboardLayout } from '../../components/dashboard/DashboardLayout'
import { Link } from 'react-router-dom'
import { Plus, Globe, MoreVertical, Eye, Edit, Settings, Star } from 'lucide-react'
import { useState } from 'react'

const allSites = [
  { name: 'Brewed Coffee Co.', domain: 'brewedcoffee.co', status: 'Live', visits: '12,420', score: 98, updated: '2 hours ago', color: 'brand' },
  { name: 'Studio North', domain: 'studionorth.design', status: 'Live', visits: '8,210', score: 97, updated: '1 day ago', color: 'accent' },
  { name: 'Helix Health', domain: 'helixhealth.io', status: 'Draft', visits: '0', score: 0, updated: '3 days ago', color: 'gold' },
  { name: 'Founders Journal', domain: 'foundersjournal.co', status: 'Live', visits: '4,890', score: 96, updated: '5 hours ago', color: 'brand' },
  { name: 'Lumen SaaS', domain: 'lumen.saas', status: 'Live', visits: '22,690', score: 98, updated: '1 hour ago', color: 'accent' },
]

const colorMap: Record<string, string> = {
  brand: 'bg-brand-500/15 text-brand-300 border-brand-500/30',
  accent: 'bg-accent-500/15 text-accent-300 border-accent-500/30',
  gold: 'bg-gold-500/15 text-gold-300 border-gold-500/30',
}

const statusMap: Record<string, string> = {
  Live: 'bg-brand-500/15 text-brand-300 border-brand-500/30',
  Draft: 'bg-ink-700/40 text-ink-300 border-ink-600',
}

export function Sites() {
  const [filter, setFilter] = useState<'all' | 'live' | 'draft'>('all')
  const filtered = allSites.filter((s) => filter === 'all' || s.status.toLowerCase() === filter)

  return (
    <DashboardLayout title="My sites">
      <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">My sites</h1>
          <p className="mt-1 text-sm text-ink-400">5 of 10 sites used on the Pro plan</p>
        </div>
        <Link to="/dashboard/builder" className="btn-primary">
          <Plus className="h-4 w-4" />
          New site
        </Link>
      </div>

      <div className="mb-5 flex items-center gap-2">
        {(['all', 'live', 'draft'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
              filter === f ? 'bg-ink-800 text-white' : 'text-ink-400 hover:text-white'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((s) => (
          <div key={s.name} className="card-hover group overflow-hidden">
            <div className={`relative aspect-[16/10] bg-gradient-to-br ${s.color === 'brand' ? 'from-brand-900/40 to-ink-950' : s.color === 'accent' ? 'from-accent-900/40 to-ink-950' : 'from-gold-900/40 to-ink-950'} p-5`}>
              <div className="absolute inset-0 grid-bg opacity-30" />
              <div className="relative flex h-full flex-col justify-between">
                <div className="flex items-start justify-between">
                  <span className={`badge ${statusMap[s.status]}`}>{s.status}</span>
                  <button className="opacity-0 transition-opacity group-hover:opacity-100" aria-label="More">
                    <MoreVertical className="h-4 w-4 text-ink-300" />
                  </button>
                </div>
                <div>
                  <div className="font-display text-xl font-bold text-white">{s.name}</div>
                  <div className="text-xs text-ink-400">{s.domain}</div>
                </div>
              </div>
            </div>
            <div className="border-t border-ink-800 p-4">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <div className="font-display text-sm font-bold text-white">{s.visits}</div>
                  <div className="text-[10px] text-ink-500">Visits</div>
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-white inline-flex items-center gap-1">
                    {s.score > 0 ? (
                      <>
                        <Star className="h-3 w-3 text-gold-400" />
                        {s.score}
                      </>
                    ) : '—'}
                  </div>
                  <div className="text-[10px] text-ink-500">Lighthouse</div>
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-white">{s.updated}</div>
                  <div className="text-[10px] text-ink-500">Updated</div>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <Link to="/dashboard/builder" className="btn-secondary flex-1 py-2 text-xs">
                  <Edit className="h-3.5 w-3.5" />
                  Edit
                </Link>
                <a href="#" className="btn-ghost px-3 py-2 text-xs" aria-label="View">
                  <Eye className="h-3.5 w-3.5" />
                </a>
                <button className="btn-ghost px-3 py-2 text-xs" aria-label="Settings">
                  <Settings className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}

        <Link
          to="/dashboard/builder"
          className="group flex min-h-[280px] flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-ink-800 text-ink-400 transition-colors hover:border-brand-500/50 hover:text-brand-300"
        >
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-ink-700 bg-ink-900 transition-colors group-hover:border-brand-500/50 group-hover:bg-brand-500/10">
            <Plus className="h-5 w-5" />
          </span>
          <div className="text-sm font-medium">Create a new site</div>
          <div className="text-xs text-ink-500">Start from scratch, a template, or AI</div>
        </Link>
      </div>
    </DashboardLayout>
  )
}
