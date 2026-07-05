import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { MessageSquare, Wand2, Palette, Rocket } from 'lucide-react'

const steps = [
  {
    icon: MessageSquare,
    title: 'Describe your business',
    desc: 'Tell our AI what you do, who you serve, and what makes you different. Plain English — no prompts to engineer.',
    detail: '1–2 sentences is enough. The AI extracts your brand, audience, and value proposition automatically.',
  },
  {
    icon: Wand2,
    title: 'AI builds your site',
    desc: 'In under 30 seconds, you get a complete site: hero, features, pricing, testimonials, FAQ, and contact — all editable.',
    detail: 'Every section is generated with your brand voice, real copy, and SEO-optimized structure.',
  },
  {
    icon: Palette,
    title: 'Customize visually',
    desc: 'Drag-and-drop to refine. Restyle with one click. Ask the AI to rewrite, expand, or restructure any section.',
    detail: 'Pixel-grade control when you want it. AI assistance when you don\'t. No code, ever.',
  },
  {
    icon: Rocket,
    title: 'Publish & grow',
    desc: 'Connect your domain, hit publish, and your site is live on a global edge CDN with SSL, SEO, and analytics baked in.',
    detail: 'Add forms, CRM, marketing automations, and A/B tests from the same dashboard.',
  },
]

export function HowItWorks() {
  return (
    <section className="section relative">
      <div className="container-page">
        <SectionHeading
          eyebrow="From idea to live in 4 steps"
          title={<>How <span className="text-gradient">LaunchForge AI</span> works</>}
          description="No code. No templates that look like everyone else's. Just describe, refine, and ship."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.title} index={i}>
              <div className="card-hover relative h-full p-6">
                <div className="absolute right-5 top-5 font-display text-5xl font-extrabold text-ink-800">
                  0{i + 1}
                </div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brand-500/30 bg-brand-500/10 text-brand-300">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-300">{s.desc}</p>
                <p className="mt-3 text-xs leading-relaxed text-ink-500">{s.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
