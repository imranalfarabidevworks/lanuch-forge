import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { Star } from 'lucide-react'

const testimonials = [
  {
    quote:
      'We replaced three tools with LaunchForge AI. Our team ships client sites in a third of the time, and the AI generation is genuinely good — not the generic stuff you get elsewhere.',
    name: 'Maya Chen',
    role: 'Founder, Studio North',
    avatar: 'from-brand-400 to-accent-500',
  },
  {
    quote:
      'The performance gate is a game changer. We stopped shipping slow sites by accident. Our median Lighthouse went from 72 to 96 in the first month.',
    name: 'Daniel Okafor',
    role: 'Lead Engineer, Helix Health',
    avatar: 'from-accent-400 to-brand-500',
  },
  {
    quote:
      'I built my entire portfolio in an afternoon. The AI understood my brand voice and the templates didn\'t look like everyone else\'s. I landed two clients from it that week.',
    name: 'Priya Raman',
    role: 'Independent Designer',
    avatar: 'from-gold-400 to-brand-500',
  },
  {
    quote:
      'As an agency, the white-label dashboard and client portal closed the deal for us. We now manage 40 client sites from one workspace.',
    name: 'Tom Becker',
    role: 'Director, Atlas Agency',
    avatar: 'from-brand-500 to-gold-500',
  },
  {
    quote:
      'The CRM + marketing automation being built in means we actually use it. Our contact form leads go straight into a pipeline and trigger an email sequence. No Zapier needed.',
    name: 'Sofia Alvarez',
    role: 'Growth Lead, Lumen SaaS',
    avatar: 'from-accent-500 to-gold-500',
  },
  {
    quote:
      'We needed SSO, audit logs, and a real DPA for our enterprise clients. LaunchForge AI was the only AI builder that took security seriously from day one.',
    name: 'James Whitfield',
    role: 'CIO, Northwind Group',
    avatar: 'from-gold-500 to-accent-500',
  },
]

export function Testimonials() {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Loved by builders"
          title={<>Don't take <span className="text-gradient">our word</span> for it</>}
          description="Thousands of freelancers, agencies, and teams build on LaunchForge AI every day. Here's what they say."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} index={i % 3}>
              <figure className="card-hover flex h-full flex-col p-6">
                <div className="flex items-center gap-1 text-gold-400">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink-200">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-ink-800 pt-5">
                  <span className={`inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${t.avatar} text-sm font-bold text-ink-950`}>
                    {t.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-white">{t.name}</div>
                    <div className="text-xs text-ink-400">{t.role}</div>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
