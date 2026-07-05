import { Reveal } from '../ui/Reveal'

const stats = [
  { value: '1.2M+', label: 'Sites published', sub: 'and counting' },
  { value: '10M+', label: 'AI generations / mo', sub: 'across all users' },
  { value: '95', label: 'Median Lighthouse', sub: 'for published sites' },
  { value: '99.95%', label: 'Uptime SLA', sub: 'edge-delivered' },
  { value: '300+', label: 'Edge locations', sub: 'global CDN' },
  { value: '< 30s', label: 'AI generation time', sub: 'for a full site' },
  { value: '70%', label: 'Creator revenue share', sub: 'on marketplace' },
  { value: '5,000+', label: 'Templates', sub: 'free + premium' },
]

export function Stats() {
  return (
    <section className="section-tight">
      <div className="container-page">
        <div className="card overflow-hidden">
          <div className="grid grid-cols-2 divide-ink-800 sm:grid-cols-4 sm:divide-x">
            {stats.map((s, i) => (
              <Reveal key={s.label} index={i % 4}>
                <div className="border-b border-ink-800 p-6 text-center sm:border-b-0">
                  <div className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                    {s.value}
                  </div>
                  <div className="mt-1.5 text-sm font-medium text-ink-200">{s.label}</div>
                  <div className="mt-0.5 text-xs text-ink-500">{s.sub}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
