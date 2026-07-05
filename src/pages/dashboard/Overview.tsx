import { DashboardLayout } from '../../components/dashboard/DashboardLayout'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Globe,
  Sparkles,
  Users,
  Eye,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Plus,
  Zap,
  Mail,
  ShoppingCart,
  Star,
} from 'lucide-react'

const kpis = [
  { label: 'Total visits', value: '48,210', delta: '+12.4%', trend: 'up', icon: Eye, color: 'brand' },
  { label: 'AI generations', value: '342', delta: '+18 this week', trend: 'up', icon: Sparkles, color: 'accent' },
  { label: 'CRM contacts', value: '1,847', delta: '+92', trend: 'up', icon: Users, color: 'gold' },
  { label: 'Revenue', value: '$8,420', delta: '-3.2%', trend: 'down', icon: ShoppingCart, color: 'brand' },
] as const

const trafficData = [42, 58, 47, 65, 72, 68, 80, 76, 88, 95, 102, 110, 98, 105, 120, 132, 128, 140, 152, 148, 160, 172, 168, 180]

const sites = [
  { name: 'Brewed Coffee Co.', domain: 'brewedcoffee.co', status: 'Live', visits: '12,420', score: 98, color: 'brand' },
  { name: 'Studio North', domain: 'studionorth.design', status: 'Live', visits: '8,210', score: 97, color: 'accent' },
  { name: 'Helix Health', domain: 'helixhealth.io', status: 'Draft', visits: '0', score: 0, color: 'gold' },
  { name: 'Founders Journal', domain: 'foundersjournal.co', status: 'Live', visits: '4,890', score: 96, color: 'brand' },
]

const activity = [
  { icon: Sparkles, text: 'AI generated 3 new sections for Brewed Coffee Co.', time: '2 min ago', color: 'brand' },
  { icon: Users, text: 'New CRM contact: Sarah Kim from Acme Inc.', time: '12 min ago', color: 'accent' },
  { icon: Mail, text: 'Marketing campaign "Welcome series" sent to 240 contacts', time: '1 hour ago', color: 'gold' },
  { icon: ShoppingCart, text: 'New order #1042 — $42.00 on Brewed Coffee Co.', time: '2 hours ago', color: 'brand' },
  { icon: Globe, text: 'Studio North published a new blog post', time: '4 hours ago', color: 'accent' },
  { icon: Star, text: 'New 5-star review on Founders Journal', time: '6 hours ago', color: 'gold' },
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

export function Overview() {
  return (
    <DashboardLayout title="Dashboard">
      <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Welcome back, Ada
          </h1>
          <p className="mt-1 text-sm text-ink-400">
            Here's what's happening across your 4 sites today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/dashboard/builder" className="btn-primary group">
            <Sparkles className="h-4 w-4" />
            Generate with AI
          </Link>
          <button className="btn-secondary">
            <Plus className="h-4 w-4" />
            New site
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k, i) => (
          <motion.div
            key={k.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="card p-5"
          >
            <div className="flex items-center justify-between">
              <span className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border ${colorMap[k.color] ?? 'bg-ink-800 text-ink-300 border-ink-700'}`}>
                <k.icon className="h-4.5 w-4.5" />
              </span>
              <span className={`inline-flex items-center gap-1 text-xs ${k.trend === 'up' ? 'text-brand-400' : 'text-red-400'}`}>
                {k.trend === 'up' ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {k.delta}
              </span>
            </div>
            <div className="mt-4 font-display text-2xl font-bold text-white">{k.value}</div>
            <div className="mt-0.5 text-xs text-ink-400">{k.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-base font-semibold text-white">Traffic overview</h3>
              <p className="text-xs text-ink-400">Last 24 hours · all sites</p>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 text-ink-300">
                <span className="h-2 w-2 rounded-full bg-brand-400" /> Visits
              </span>
              <span className="inline-flex items-center gap-1.5 text-ink-300">
                <span className="h-2 w-2 rounded-full bg-accent-400" /> Unique
              </span>
            </div>
          </div>
          <div className="mt-6 h-48">
            <TrafficChart data={trafficData} />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 border-t border-ink-800 pt-4 text-center">
            <div>
              <div className="font-display text-lg font-bold text-white">48.2K</div>
              <div className="text-xs text-ink-400">Total visits</div>
            </div>
            <div>
              <div className="font-display text-lg font-bold text-white">32.1K</div>
              <div className="text-xs text-ink-400">Unique visitors</div>
            </div>
            <div>
              <div className="font-display text-lg font-bold text-white">2:14</div>
              <div className="text-xs text-ink-400">Avg. session</div>
            </div>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-display text-base font-semibold text-white">Recent activity</h3>
          <ul className="mt-4 space-y-3">
            {activity.map((a, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${colorMap[a.color]}`}>
                  <a.icon className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs leading-relaxed text-ink-200">{a.text}</p>
                  <p className="mt-0.5 text-[10px] text-ink-500">{a.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 card overflow-hidden">
        <div className="flex items-center justify-between border-b border-ink-800 p-5">
          <div>
            <h3 className="font-display text-base font-semibold text-white">Your sites</h3>
            <p className="text-xs text-ink-400">4 of 10 sites used on the Pro plan</p>
          </div>
          <Link to="/dashboard/sites" className="btn-ghost text-xs">
            View all
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-ink-800 text-xs uppercase tracking-wider text-ink-500">
              <tr>
                <th className="px-5 py-3 font-medium">Site</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Visits (30d)</th>
                <th className="px-5 py-3 font-medium">Lighthouse</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-800">
              {sites.map((s) => (
                <tr key={s.name} className="transition-colors hover:bg-ink-900/60">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border ${colorMap[s.color]}`}>
                        <Globe className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="font-medium text-white">{s.name}</div>
                        <div className="text-xs text-ink-500">{s.domain}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`badge ${statusMap[s.status]}`}>{s.status}</span>
                  </td>
                  <td className="px-5 py-4 text-ink-200">{s.visits}</td>
                  <td className="px-5 py-4">
                    {s.score > 0 ? (
                      <span className="inline-flex items-center gap-1.5 text-ink-200">
                        <span className="h-1.5 w-12 overflow-hidden rounded-full bg-ink-800">
                          <span
                            className="block h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-500"
                            style={{ width: `${s.score}%` }}
                          />
                        </span>
                        {s.score}
                      </span>
                    ) : (
                      <span className="text-ink-600">—</span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Link to="/dashboard/builder" className="btn-ghost px-3 py-1.5 text-xs">
                      Open
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div className="card p-5">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gold-500/30 bg-gold-500/10 text-gold-300">
              <Zap className="h-4.5 w-4.5" />
            </span>
            <div>
              <h3 className="font-display text-base font-semibold text-white">AI credit usage</h3>
              <p className="text-xs text-ink-400">Resets in 12 days</p>
            </div>
          </div>
          <div className="mt-4 flex items-end justify-between">
            <span className="font-display text-3xl font-bold text-white">342</span>
            <span className="text-sm text-ink-400">/ 500 used</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-ink-800">
            <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-brand-500 to-accent-500" />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg border border-ink-800 bg-ink-900/60 p-3">
              <div className="font-display text-lg font-bold text-white">186</div>
              <div className="text-[10px] text-ink-500">Generations</div>
            </div>
            <div className="rounded-lg border border-ink-800 bg-ink-900/60 p-3">
              <div className="font-display text-lg font-bold text-white">98</div>
              <div className="text-[10px] text-ink-500">Rewrites</div>
            </div>
            <div className="rounded-lg border border-ink-800 bg-ink-900/60 p-3">
              <div className="font-display text-lg font-bold text-white">58</div>
              <div className="text-[10px] text-ink-500">Images</div>
            </div>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-display text-base font-semibold text-white">Quick actions</h3>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {[
              { icon: Sparkles, label: 'Generate site', to: '/dashboard/builder', color: 'brand' },
              { icon: Globe, label: 'Browse templates', to: '/dashboard/templates', color: 'accent' },
              { icon: Mail, label: 'New campaign', to: '/dashboard/marketing', color: 'gold' },
              { icon: Users, label: 'Add contact', to: '/dashboard/crm', color: 'brand' },
            ].map((a) => (
              <Link
                key={a.label}
                to={a.to}
                className="card-hover group flex flex-col items-start gap-3 p-4"
              >
                <span className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border ${colorMap[a.color]}`}>
                  <a.icon className="h-4.5 w-4.5" />
                </span>
                <span className="text-sm font-medium text-white">{a.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

function TrafficChart({ data }: { data: number[] }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const width = 100
  const height = 100
  const step = width / (data.length - 1)

  const points = data.map((d, i) => {
    const x = i * step
    const y = height - ((d - min) / range) * (height - 10) - 5
    return [x, y]
  })

  const path = points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x} ${y}`).join(' ')
  const areaPath = `${path} L ${width} ${height} L 0 ${height} Z`

  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
      <defs>
        <linearGradient id="trafficGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(21,176,116,0.35)" />
          <stop offset="100%" stopColor="rgba(21,176,116,0)" />
        </linearGradient>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#15b074" />
          <stop offset="100%" stopColor="#3385fc" />
        </linearGradient>
      </defs>
      <motion.path
        d={areaPath}
        fill="url(#trafficGrad)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      />
      <motion.path
        d={path}
        fill="none"
        stroke="url(#lineGrad)"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        vectorEffect="non-scaling-stroke"
      />
      {points.map(([x, y], i) => (
        <motion.circle
          key={i}
          cx={x}
          cy={y}
          r="0.8"
          fill="#15b074"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 + i * 0.02 }}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  )
}
