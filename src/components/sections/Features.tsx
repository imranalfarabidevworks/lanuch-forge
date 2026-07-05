import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { Wand2, Gauge, ShieldCheck, Code2, GitBranch, Globe2, Layers, Workflow } from 'lucide-react'

const features = [
  {
    icon: Wand2,
    title: 'AI-native, not AI-bolted-on',
    desc: 'Every workflow starts with AI — generate, rewrite, restyle, and optimize with a single prompt. The assistant understands your brand, content, and layout.',
    points: ['Brand-aware generation', 'Inline AI rewrite', 'Layout from prompt', 'AI SEO meta'],
  },
  {
    icon: Gauge,
    title: 'Performance is a publish gate',
    desc: 'Lighthouse is checked before every publish. If your site drops below 90, we tell you why and how to fix it — before users see a slow page.',
    points: ['Lighthouse-gated publish', 'Core Web Vitals monitor', 'Auto image optimization', 'Edge CDN delivery'],
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise-grade security',
    desc: 'SSO/SAML, RBAC, audit trails, encryption at rest and in transit, and SOC 2-ready controls — built in from day one, not a future roadmap item.',
    points: ['SSO / SAML', 'Granular RBAC', 'Audit trail', 'Encryption everywhere'],
  },
  {
    icon: Code2,
    title: 'Open by default',
    desc: 'Export to clean HTML or React. Use our API and webhooks to integrate with anything. No lock-in, ever.',
    points: ['HTML + React export', 'Public REST API', 'Webhooks', 'Custom components'],
  },
  {
    icon: GitBranch,
    title: 'Version history & branching',
    desc: 'Every change is a snapshot. Roll back in one click. Branch a site to experiment without touching the live version.',
    points: ['Unlimited snapshots', 'One-click rollback', 'Site branching', 'Diff viewer'],
  },
  {
    icon: Globe2,
    title: 'Global edge delivery',
    desc: 'Every published site is served from 300+ edge locations with automatic ISR, image optimization, and SSL.',
    points: ['300+ edge PoPs', 'Automatic ISR', 'Free SSL', 'Custom domains'],
  },
  {
    icon: Layers,
    title: 'Reusable design system',
    desc: 'Define brand tokens once — color, type, spacing, components — and reuse them across every site in your organization.',
    points: ['Brand tokens', 'Shared components', 'Cross-site sync', 'Theme inheritance'],
  },
  {
    icon: Workflow,
    title: 'Automations & webhooks',
    desc: 'Trigger workflows on form submit, purchase, or AI generation. Connect to 5,000+ apps via webhooks and Zapier.',
    points: ['Visual automations', 'Webhook triggers', 'CRM sync', 'Slack & email alerts'],
  },
]

export function Features() {
  return (
    <section id="features" className="section relative">
      <div className="container-page">
        <SectionHeading
          eyebrow="Why LaunchForge AI"
          title={<>Built like a <span className="text-gradient">billion-dollar</span> product</>}
          description="Eight pillars that make LaunchForge AI the most production-ready, enterprise-grade website builder on the market."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {features.map((f, i) => (
            <Reveal key={f.title} index={i % 2}>
              <div className="card-hover group h-full p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-500/30 bg-brand-500/10 text-brand-300 transition-transform group-hover:scale-105">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">{f.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-400">{f.desc}</p>
                  </div>
                </div>
                <ul className="mt-5 grid grid-cols-2 gap-2">
                  {f.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-xs text-ink-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
