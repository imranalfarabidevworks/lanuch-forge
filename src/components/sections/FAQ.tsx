import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { cn } from '../../lib/utils'

const faqs = [
  {
    q: 'Do I need to know how to code?',
    a: 'No. LaunchForge AI is fully no-code. You can describe your business in plain English, and the AI builds a complete, editable site. If you do code, you can export to clean HTML or React and extend with our API.',
  },
  {
    q: 'How is this different from other AI website builders?',
    a: 'Most AI builders produce generic, low-quality output that ranks poorly and looks templated. LaunchForge AI is domain-aware (it understands your business), brand-aware (it learns your voice), and performance-gated (we won\'t let you publish a slow site).',
  },
  {
    q: 'Can I use my own domain?',
    a: 'Yes. Every paid plan includes at least one custom domain. You can connect an existing domain or purchase one through us. SSL, DNS, and redirects are managed automatically.',
  },
  {
    q: 'What\'s included in the AI credits?',
    a: 'AI credits cover site generations, section rewrites, AI image generation, SEO meta generation, and AI assistant chats. Each plan includes a monthly allowance, and you can buy more at any time.',
  },
  {
    q: 'Do you offer a free plan?',
    a: 'Yes. The Free plan includes 1 site, 10 AI generations per month, 500MB storage, and a LaunchForge subdomain. It\'s free forever — no credit card required.',
  },
  {
    q: 'Can I sell things on my site?',
    a: 'Yes. The Pro plan and above include e-commerce with up to 100 products. The Team plan supports 1,000, and Agency supports 10,000. We use Stripe and SSLCommerz for payments.',
  },
  {
    q: 'Is LaunchForge AI secure enough for enterprises?',
    a: 'Yes. The Enterprise plan includes SSO/SAML, SCIM provisioning, granular RBAC, audit trails, encryption at rest and in transit, custom DPA, and a 99.95% uptime SLA. We\'re SOC 2 Type II ready.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. There are no contracts on any plan except Enterprise. You can cancel or downgrade at any time, and you keep access until the end of your billing period.',
  },
  {
    q: 'Do you offer refunds?',
    a: 'We offer a 14-day free trial on all paid plans, so you can try before you pay. After that, we offer a no-questions-asked refund within 7 days of your first paid invoice.',
  },
  {
    q: 'Can I migrate my existing site?',
    a: 'Yes. Paste your URL into the importer, and LaunchForge AI will analyze your existing site and recreate it as an editable, optimized LaunchForge site. The import is in beta and improving weekly.',
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Frequently asked"
          title={<>Questions, <span className="text-gradient">answered</span></>}
          description="Everything you need to know about LaunchForge AI. Can't find what you're looking for? Reach out to our team."
        />

        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <Reveal key={f.q} index={i % 3}>
                <div className="card overflow-hidden">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-base font-semibold text-white">{f.q}</span>
                    <ChevronDown
                      className={cn(
                        'h-5 w-5 shrink-0 text-ink-400 transition-transform duration-300',
                        isOpen && 'rotate-180 text-brand-400',
                      )}
                    />
                  </button>
                  <div
                    className={cn(
                      'grid transition-all duration-300',
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-ink-300">{f.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
