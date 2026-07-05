import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { ArrowUpRight, Star } from 'lucide-react'

const sites = [
  {
    name: 'Brewed Coffee Co.',
    category: 'E-commerce',
    desc: 'Subscription coffee storefront with AI-generated product copy.',
    gradient: 'from-amber-900/40 via-ink-900 to-ink-950',
    accent: 'gold',
    score: 98,
  },
  {
    name: 'Studio North',
    category: 'Portfolio',
    desc: 'Architecture studio portfolio with case studies and project gallery.',
    gradient: 'from-accent-900/40 via-ink-900 to-ink-950',
    accent: 'accent',
    score: 97,
  },
  {
    name: 'Helix Health',
    category: 'Business',
    desc: 'Healthcare clinic with online booking and HIPAA-ready forms.',
    gradient: 'from-brand-900/40 via-ink-900 to-ink-950',
    accent: 'brand',
    score: 99,
  },
  {
    name: 'Founders Journal',
    category: 'Blog',
    desc: 'AI-assisted publication with newsletter and member paywall.',
    gradient: 'from-gold-900/40 via-ink-900 to-ink-950',
    accent: 'gold',
    score: 96,
  },
  {
    name: 'Lumen SaaS',
    category: 'Landing page',
    desc: 'Conversion-optimized launch page with A/B-tested hero.',
    gradient: 'from-accent-800/40 via-ink-900 to-ink-950',
    accent: 'accent',
    score: 98,
  },
  {
    name: 'Atlas Agency',
    category: 'Agency',
    desc: 'White-label agency site with client portal and CRM.',
    gradient: 'from-brand-800/40 via-ink-900 to-ink-950',
    accent: 'brand',
    score: 97,
  },
]

const accentMap: Record<string, string> = {
  brand: 'text-brand-300 bg-brand-500/10 border-brand-500/30',
  accent: 'text-accent-300 bg-accent-500/10 border-accent-500/30',
  gold: 'text-gold-300 bg-gold-500/10 border-gold-500/30',
}

export function Showcase() {
  return (
    <section id="showcase" className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Made with LaunchForge AI"
          title={<>Real sites, <span className="text-gradient">real results</span></>}
          description="A sample of sites built and shipped on LaunchForge AI — each one generated, customized, and published in under a day."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sites.map((s, i) => (
            <Reveal key={s.name} index={i % 3}>
              <a href="#waitlist" className="group block overflow-hidden rounded-2xl border border-ink-800 bg-ink-900/60 transition-all duration-300 hover:border-ink-700 hover:shadow-card">
                <div className={`relative aspect-[16/10] bg-gradient-to-br ${s.gradient} p-5`}>
                  <div className="absolute inset-0 grid-bg opacity-30" />
                  <div className="relative flex h-full flex-col justify-between">
                    <div className="flex items-start justify-between">
                      <span className={`badge ${accentMap[s.accent]}`}>{s.category}</span>
                      <span className="inline-flex items-center gap-1 text-xs text-ink-300">
                        <Star className="h-3 w-3 text-gold-400" />
                        {s.score}
                      </span>
                    </div>
                    <div>
                      <div className="font-display text-2xl font-bold text-white">{s.name}</div>
                      <div className="mt-1 text-xs text-ink-300">{s.desc}</div>
                    </div>
                  </div>
                  <div className="absolute right-4 top-4 opacity-0 transition-opacity group-hover:opacity-100">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-ink-800 px-5 py-3">
                  <span className="text-xs text-ink-400">launchforge.ai/site</span>
                  <span className="text-xs font-medium text-brand-300 transition-colors group-hover:text-brand-200">
                    View case study →
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
