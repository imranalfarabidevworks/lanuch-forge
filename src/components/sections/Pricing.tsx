import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Sparkles, ArrowRight } from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { cn } from '../../lib/utils'

type Cycle = 'monthly' | 'yearly'

const plans = [
  {
    name: 'Free',
    slug: 'free',
    tagline: 'For trying things out',
    monthly: 0,
    yearly: 0,
    cta: 'Start free',
    highlight: false,
    features: [
      '1 site',
      '10 AI generations / mo',
      '500MB storage',
      'LaunchForge subdomain',
      'Community templates',
      'Basic analytics',
      'Mobile-first builder',
    ],
  },
  {
    name: 'Starter',
    slug: 'starter',
    tagline: 'For your first real site',
    monthly: 19,
    yearly: 15,
    cta: 'Start 14-day trial',
    highlight: false,
    features: [
      '3 sites',
      '100 AI generations / mo',
      '5GB storage',
      '1 custom domain',
      'Premium templates',
      'Form builder',
      'SEO tools',
      'Email support',
    ],
  },
  {
    name: 'Pro',
    slug: 'pro',
    tagline: 'For freelancers & founders',
    monthly: 49,
    yearly: 39,
    cta: 'Start 14-day trial',
    highlight: true,
    features: [
      '10 sites',
      '500 AI generations / mo',
      '25GB storage',
      '3 custom domains',
      'Remove LaunchForge branding',
      'Blog + CMS',
      'Up to 100 products',
      'CRM (5,000 contacts)',
      'Marketing automations',
      'Priority support',
    ],
  },
  {
    name: 'Team',
    slug: 'team',
    tagline: 'For small teams & startups',
    monthly: 99,
    yearly: 79,
    cta: 'Start 14-day trial',
    highlight: false,
    features: [
      '25 sites',
      '2,000 AI generations / mo',
      '100GB storage',
      '10 custom domains',
      '10 team members',
      'Version history & branching',
      'Up to 1,000 products',
      'CRM (25,000 contacts)',
      'A/B testing',
      'Audit log (30 days)',
    ],
  },
  {
    name: 'Agency',
    slug: 'agency',
    tagline: 'For agencies & studios',
    monthly: 249,
    yearly: 199,
    cta: 'Talk to sales',
    highlight: false,
    features: [
      '100 sites',
      '10,000 AI generations / mo',
      '500GB storage',
      '50 custom domains',
      '25 team members',
      'White-label dashboard',
      'Client billing',
      'Up to 10,000 products',
      'CRM (100,000 contacts)',
      'Audit log (1 year)',
    ],
  },
  {
    name: 'Enterprise',
    slug: 'enterprise',
    tagline: 'For large organizations',
    monthly: null,
    yearly: null,
    cta: 'Contact sales',
    highlight: false,
    features: [
      'Unlimited sites',
      'Custom AI credits',
      'Custom storage',
      'Unlimited domains',
      'Unlimited team members',
      'SSO / SAML',
      'SCIM provisioning',
      'Dedicated infrastructure',
      'Custom DPA & SLA',
      'Unlimited audit log',
      '24/7 priority support',
    ],
  },
]

export function Pricing() {
  const [cycle, setCycle] = useState<Cycle>('yearly')

  const ctaHref = (slug: string) => {
    if (slug === 'free') return '/register'
    if (slug === 'enterprise') return '/#contact'
    return `/checkout?plan=${slug}&cycle=${cycle}`
  }

  return (
    <section id="pricing" className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Simple, transparent pricing"
          title={<>Pricing that <span className="text-gradient">scales with you</span></>}
          description="Start free. Upgrade when you grow. Every plan includes the full platform — you only pay for more sites, AI, and team members."
        />

        <div className="mt-8 flex items-center justify-center">
          <div className="inline-flex items-center gap-1 rounded-xl border border-ink-800 bg-ink-900/60 p-1">
            <button
              onClick={() => setCycle('monthly')}
              className={cn(
                'rounded-lg px-4 py-2 text-sm font-medium transition-colors',
                cycle === 'monthly' ? 'bg-ink-700 text-white' : 'text-ink-400 hover:text-white',
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setCycle('yearly')}
              className={cn(
                'inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors',
                cycle === 'yearly' ? 'bg-ink-700 text-white' : 'text-ink-400 hover:text-white',
              )}
            >
              Yearly
              <span className="badge-brand text-[10px]">Save 20%</span>
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, i) => {
            const price = cycle === 'monthly' ? plan.monthly : plan.yearly
            return (
              <Reveal key={plan.name} index={i % 3}>
                <div
                  className={cn(
                    'relative flex h-full flex-col p-6 sm:p-7',
                    plan.highlight
                      ? 'rounded-2xl border-2 border-brand-500/60 bg-gradient-to-b from-brand-500/10 to-ink-900/60 shadow-glow'
                      : 'card-hover',
                  )}
                >
                  {plan.highlight && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="badge-brand">
                        <Sparkles className="h-3 w-3" /> Most popular
                      </span>
                    </div>
                  )}
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">{plan.name}</h3>
                    <p className="mt-1 text-sm text-ink-400">{plan.tagline}</p>
                  </div>
                  <div className="mt-5 flex items-end gap-1">
                    {price === null ? (
                      <span className="font-display text-3xl font-bold text-white">Custom</span>
                    ) : (
                      <>
                        <span className="font-display text-4xl font-extrabold text-white">
                          ${price}
                        </span>
                        <span className="mb-1 text-sm text-ink-400">/mo</span>
                      </>
                    )}
                  </div>
                  {cycle === 'yearly' && price !== null && price > 0 && (
                    <p className="mt-1 text-xs text-brand-400">Billed annually</p>
                  )}
                  <Link
                    to={ctaHref(plan.slug)}
                    className={cn(
                      'mt-6 w-full',
                      plan.highlight ? 'btn-primary group' : 'btn-secondary group',
                    )}
                  >
                    {plan.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <ul className="mt-6 space-y-3 border-t border-ink-800 pt-6">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-ink-200">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>

        <p className="mt-10 text-center text-sm text-ink-400">
          All paid plans include a 14-day free trial. No credit card required. Cancel anytime.
        </p>
      </div>
    </section>
  )
}
