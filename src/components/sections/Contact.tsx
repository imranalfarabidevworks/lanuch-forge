import { Reveal } from '../ui/Reveal'
import { ContactForm } from '../forms/ContactForm'
import { Mail, MessageSquare, Calendar, Building2 } from 'lucide-react'

const channels = [
  { icon: Mail, label: 'Email', value: 'hello@launchforge.ai', href: 'mailto:hello@launchforge.ai' },
  { icon: MessageSquare, label: 'Live chat', value: 'Mon–Fri, 9am–6pm ET', href: '#' },
  { icon: Calendar, label: 'Book a demo', value: '30 min with our team', href: '#' },
  { icon: Building2, label: 'Enterprise', value: 'enterprise@launchforge.ai', href: 'mailto:enterprise@launchforge.ai' },
]

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container-page">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <span className="eyebrow">Get in touch</span>
              <h2 className="h2 mt-3">
                Let's <span className="text-gradient">talk</span>.
              </h2>
              <p className="lead mt-5 max-w-md">
                Whether you're evaluating LaunchForge AI for your team, need a custom demo,
                or want to partner — we'd love to hear from you.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {channels.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    className="card-hover group flex items-start gap-3 p-4"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-500/30 bg-brand-500/10 text-brand-300">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-ink-500">{c.label}</div>
                      <div className="mt-0.5 text-sm font-medium text-white">{c.value}</div>
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-8 card p-5">
                <div className="flex items-center gap-2 text-sm text-ink-200">
                  <span className="h-2 w-2 rounded-full bg-brand-400 animate-pulse-soft" />
                  Average response time: under 4 hours
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal index={1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
