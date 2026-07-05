import { DashboardLayout } from '../../components/dashboard/DashboardLayout'
import { motion } from 'framer-motion'
import { Eye, Users, Clock, ArrowUpRight, Globe, Smartphone, Monitor } from 'lucide-react'

const kpis = [
  { label: 'Total visits', value: '48,210', delta: '+12.4%', icon: Eye },
  { label: 'Unique visitors', value: '32,148', delta: '+8.1%', icon: Users },
  { label: 'Avg. session', value: '2:14', delta: '+0:12', icon: Clock },
  { label: 'Bounce rate', value: '38.2%', delta: '-2.4%', icon: ArrowUpRight },
]

const traffic = [42, 58, 47, 65, 72, 68, 80, 76, 88, 95, 102, 110, 98, 105, 120, 132, 128, 140, 152, 148, 160, 172, 168, 180, 175, 182, 190, 185, 195, 210]

const sources = [
  { name: 'Organic search', value: 42, color: 'bg-brand-500' },
  { name: 'Direct', value: 28, color: 'bg-accent-500' },
  { name: 'Social', value: 18, color: 'bg-gold-500' },
  { name: 'Referral', value: 8, color: 'bg-ink-500' },
  { name: 'Email', value: 4, color: 'bg-ink-600' },
]

const pages = [
  { path: '/', views: '18,420', share: '38%', trend: '+5.2%' },
  { path: '/pricing', views: '8,210', share: '17%', trend: '+2.1%' },
  { path: '/blog/ai-website-builder', views: '6,890', share: '14%', trend: '+18.4%' },
  { path: '/features', views: '5,420', share: '11%', trend: '+1.8%' },
  { path: '/contact', views: '3,210', share: '7%', trend: '-0.4%' },
]

const devices = [
  { name: 'Desktop', value: 62, icon: Monitor },
  { name: 'Mobile', value: 34, icon: Smartphone },
  { name: 'Tablet', value: 4, icon: Globe },
]

export function Analytics() {
  return (
    <DashboardLayout title="Analytics">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">Analytics</h1>
        <p className="mt-1 text-sm text-ink-400">Privacy-first analytics across all your sites · last 30 days</p>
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
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-brand-500/30 bg-brand-500/10 text-brand-300">
                <k.icon className="h-4.5 w-4.5" />
              </span>
              <span className="text-xs text-brand-400">{k.delta}</span>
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
              <h3 className="font-display text-base font-semibold text-white">Visits over time</h3>
              <p className="text-xs text-ink-400">Last 30 days</p>
            </div>
          </div>
          <div className="mt-6 h-56">
            <BarChart data={traffic} />
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-display text-base font-semibold text-white">Traffic sources</h3>
          <div className="mt-4 space-y-3">
            {sources.map((s) => (
              <div key={s.name}>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-ink-300">{s.name}</span>
                  <span className="font-medium text-white">{s.value}%</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-ink-800">
                  <motion.div
                    className={`h-full rounded-full ${s.color}`}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 border-t border-ink-800 pt-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-500">Devices</h4>
            <div className="mt-3 space-y-2">
              {devices.map((d) => (
                <div key={d.name} className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-2 text-ink-300">
                    <d.icon className="h-3.5 w-3.5" />
                    {d.name}
                  </span>
                  <span className="font-medium text-white">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 card overflow-hidden">
        <div className="border-b border-ink-800 p-5">
          <h3 className="font-display text-base font-semibold text-white">Top pages</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-ink-800 text-xs uppercase tracking-wider text-ink-500">
              <tr>
                <th className="px-5 py-3 font-medium">Page</th>
                <th className="px-5 py-3 font-medium">Views</th>
                <th className="px-5 py-3 font-medium">Share</th>
                <th className="px-5 py-3 font-medium text-right">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-800">
              {pages.map((p) => (
                <tr key={p.path} className="transition-colors hover:bg-ink-900/60">
                  <td className="px-5 py-4 font-mono text-xs text-ink-200">{p.path}</td>
                  <td className="px-5 py-4 text-ink-200">{p.views}</td>
                  <td className="px-5 py-4 text-ink-300">{p.share}</td>
                  <td className="px-5 py-4 text-right">
                    <span className={p.trend.startsWith('+') ? 'text-brand-400' : 'text-red-400'}>
                      {p.trend}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  )
}

function BarChart({ data }: { data: number[] }) {
  const max = Math.max(...data)
  return (
    <div className="flex h-full items-end gap-1">
      {data.map((d, i) => (
        <motion.div
          key={i}
          className="flex-1 rounded-t bg-gradient-to-t from-brand-500/40 to-brand-400"
          initial={{ height: 0 }}
          whileInView={{ height: `${(d / max) * 100}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: i * 0.02 }}
        />
      ))}
    </div>
  )
}
