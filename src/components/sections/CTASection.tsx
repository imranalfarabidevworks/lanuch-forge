import { Reveal } from '../ui/Reveal'
import { ArrowRight, Sparkles } from 'lucide-react'
import { WaitlistForm } from '../forms/WaitlistForm'

export function CTASection() {
  return (
    <section id="waitlist" className="section relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-radial-fade" />
      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <span className="badge-brand">
                <Sparkles className="h-3.5 w-3.5" />
                Join the private beta
              </span>
              <h2 className="h2 mt-5">
                Build your first <span className="text-gradient">AI website</span> this week.
              </h2>
              <p className="lead mt-5 max-w-lg">
                Get priority access to LaunchForge AI, free AI credits at launch, and a personal
                onboarding call with our team. Spots are limited — we onboard 500 founders per week.
              </p>
              <ul className="mt-8 space-y-3">
                {[
                  'Free 14-day trial — no credit card required',
                  '500 bonus AI credits at launch (worth $50)',
                  'Personal onboarding call with our team',
                  'Lifetime 20% discount on any paid plan',
                ].map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm text-ink-200">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-brand-400">
                      <ArrowRight className="h-3 w-3" />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal index={1}>
            <WaitlistForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
