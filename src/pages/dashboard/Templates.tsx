import { DashboardLayout } from '../../components/dashboard/DashboardLayout'
import { useState } from 'react'
import { Search, Star, ArrowUpRight, Sparkles } from 'lucide-react'

const categories = ['All', 'Portfolio', 'Business', 'Landing page', 'E-commerce', 'Blog', 'Agency']

const templates = [
  { name: 'Aurora', category: 'Portfolio', price: 'Free', rating: 4.9, downloads: '12k', gradient: 'from-brand-900/40 to-ink-950', featured: true },
  { name: 'Northwind', category: 'Business', price: '$29', rating: 4.8, downloads: '8.2k', gradient: 'from-accent-900/40 to-ink-950', featured: false },
  { name: 'Lumen', category: 'Landing page', price: '$19', rating: 4.9, downloads: '15k', gradient: 'from-gold-900/40 to-ink-950', featured: true },
  { name: 'Brewed', category: 'E-commerce', price: '$39', rating: 4.7, downloads: '6.4k', gradient: 'from-brand-800/40 to-ink-950', featured: false },
  { name: 'Founders', category: 'Blog', price: 'Free', rating: 4.8, downloads: '9.1k', gradient: 'from-accent-800/40 to-ink-950', featured: false },
  { name: 'Atlas', category: 'Agency', price: '$49', rating: 5.0, downloads: '4.8k', gradient: 'from-gold-800/40 to-ink-950', featured: true },
  { name: 'Helix', category: 'Business', price: '$29', rating: 4.6, downloads: '3.2k', gradient: 'from-brand-700/40 to-ink-950', featured: false },
  { name: 'Studio', category: 'Portfolio', price: 'Free', rating: 4.7, downloads: '7.7k', gradient: 'from-accent-700/40 to-ink-950', featured: false },
  { name: 'Pulse', category: 'Landing page', price: '$19', rating: 4.8, downloads: '5.5k', gradient: 'from-gold-700/40 to-ink-950', featured: false },
]

export function Templates() {
  const [cat, setCat] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = templates.filter(
    (t) =>
      (cat === 'All' || t.category === cat) &&
      (query === '' || t.name.toLowerCase().includes(query.toLowerCase())),
  )

  return (
    <DashboardLayout title="Templates">
      <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">Template marketplace</h1>
          <p className="mt-1 text-sm text-ink-400">5,000+ free and premium templates. Creators keep 70%.</p>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-ink-800 bg-ink-900/60 px-3 py-2 text-sm">
          <Search className="h-4 w-4 text-ink-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search templates…"
            className="w-48 bg-transparent text-ink-200 placeholder:text-ink-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              cat === c ? 'bg-ink-800 text-white' : 'text-ink-400 hover:text-white'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((t) => (
          <div key={t.name} className="card-hover group overflow-hidden">
            <div className={`relative aspect-[16/10] bg-gradient-to-br ${t.gradient} p-5`}>
              <div className="absolute inset-0 grid-bg opacity-30" />
              <div className="relative flex h-full flex-col justify-between">
                <div className="flex items-start justify-between">
                  {t.featured && (
                    <span className="badge-gold">
                      <Sparkles className="h-3 w-3" /> Featured
                    </span>
                  )}
                  <span className="ml-auto inline-flex items-center gap-1 text-xs text-ink-300">
                    <Star className="h-3 w-3 text-gold-400" />
                    {t.rating}
                  </span>
                </div>
                <div>
                  <div className="font-display text-2xl font-bold text-white">{t.name}</div>
                  <div className="text-xs text-ink-400">{t.category}</div>
                </div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                <button className="btn-primary">
                  Use template
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-ink-800 p-4">
              <div>
                <div className="text-sm font-semibold text-white">{t.price}</div>
                <div className="text-xs text-ink-500">{t.downloads} downloads</div>
              </div>
              <button className="btn-ghost px-3 py-1.5 text-xs">Preview</button>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  )
}
