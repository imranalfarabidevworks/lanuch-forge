import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, Star, ShieldCheck, Zap } from 'lucide-react'
import { WaitlistForm } from '../forms/WaitlistForm'
import { useWaitlistCount } from '../../hooks/useWaitlistCount'

const stats = [
  { label: 'Sites published', value: '1.2M+' },
  { label: 'AI generations / mo', value: '10M+' },
  { label: 'Median Lighthouse', value: '95' },
  { label: 'Uptime SLA', value: '99.95%' },
]

const trustLogos = ['Acme', 'Northwind', 'Globex', 'Initech', 'Umbrella', 'Soylent', 'Hooli', 'Pied Piper']

export function Hero() {
  const { count, loading } = useWaitlistCount()

  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36">
      <div className="absolute inset-x-0 top-0 -z-10 h-[600px] bg-radial-fade" />

      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="badge-brand"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Now in private beta — AI-native website builder
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="h1 mt-5"
            >
              Build, launch & grow <br className="hidden sm:block" />
              <span className="text-gradient">with AI.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="lead mt-6 max-w-xl"
            >
              LaunchForge AI is the all-in-one platform to design, publish, and scale
              professional websites — without writing code. Describe your business, and
              our AI builds a complete, SEO-optimized site in minutes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link to="/register" className="btn-primary group">
                Start building free
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a href="#showcase" className="btn-outline">
                See examples
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-400"
            >
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-brand-400" />
                No credit card required
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-gold-400" />
                Free for 14 days
              </span>
              <span className="inline-flex items-center gap-1.5">
                <div className="flex -space-x-1.5">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <span
                      key={i}
                      className="h-5 w-5 rounded-full border-2 border-ink-950 bg-gradient-to-br from-brand-400 to-accent-500"
                      style={{ opacity: 1 - i * 0.12 }}
                    />
                  ))}
                </div>
                {loading ? '…' : `${count.toLocaleString()}`} founders joined
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <HeroBuilderMock />
          </motion.div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
              className="card p-5"
            >
              <div className="font-display text-2xl font-bold text-white sm:text-3xl">{s.value}</div>
              <div className="mt-1 text-xs text-ink-400 sm:text-sm">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 border-t border-ink-800 pt-10">
          <p className="text-center text-xs uppercase tracking-[0.2em] text-ink-500">
            Trusted by fast-moving teams and creators
          </p>
          <div className="relative mt-6 overflow-hidden mask-fade-r">
            <div className="flex w-max animate-marquee items-center gap-12 pr-12">
              {[...trustLogos, ...trustLogos].map((logo, i) => (
                <span
                  key={`${logo}-${i}`}
                  className="font-display text-xl font-bold text-ink-500 transition-colors hover:text-ink-200"
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function HeroBuilderMock() {
  return (
    <div className="relative">
      <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-brand-500/20 via-transparent to-accent-500/20 blur-2xl" />
      <div className="card overflow-hidden p-0 shadow-card">
        <div className="flex items-center justify-between gap-2 border-b border-ink-800 bg-ink-900/80 px-4 py-3">
          <div className="flex shrink-0 items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-500/70" />
            <span className="h-3 w-3 rounded-full bg-gold-500/70" />
            <span className="h-3 w-3 rounded-full bg-brand-500/70" />
          </div>
          <div className="flex min-w-0 flex-1 items-center justify-center gap-2 truncate rounded-md bg-ink-800/80 px-3 py-1 text-xs text-ink-400 sm:flex-none">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400 animate-pulse-soft" />
            <span className="truncate">launchforge.ai/builder</span>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <span className="badge-brand text-[10px]">Live</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr]">
          <div className="hidden border-r border-ink-800 bg-ink-900/60 p-3 sm:block">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-ink-500">Layers</div>
            <div className="mt-2 space-y-1">
              {[
                { name: 'Hero section', active: true },
                { name: 'Features grid', active: false },
                { name: 'Pricing', active: false },
                { name: 'Testimonials', active: false },
                { name: 'Footer', active: false },
              ].map((l) => (
                <div
                  key={l.name}
                  className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-xs ${
                    l.active ? 'bg-brand-500/15 text-brand-300' : 'text-ink-400'
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${l.active ? 'bg-brand-400' : 'bg-ink-600'}`} />
                  {l.name}
                </div>
              ))}
            </div>
            <div className="mt-4 text-[10px] font-semibold uppercase tracking-wider text-ink-500">Assets</div>
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="aspect-square rounded bg-ink-800/60" />
              ))}
            </div>
          </div>

          <div className="relative bg-ink-950 p-5">
            <div className="rounded-xl border border-ink-800 bg-ink-900/60 p-4">
              <div className="flex items-center gap-2 text-xs text-ink-400">
                <Sparkles className="h-3.5 w-3.5 text-brand-400" />
                AI prompt
              </div>
              <div className="mt-2 rounded-lg border border-ink-700 bg-ink-950 p-3 text-sm text-ink-200">
                <span className="text-ink-400">&gt;</span> Build a landing page for a sustainable coffee
                subscription. Warm, premium, mobile-first.
                <span className="ml-1 inline-block h-4 w-1.5 translate-y-0.5 bg-brand-400 animate-pulse-soft" />
              </div>
              <div className="mt-3 flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink-800">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '78%' }}
                    transition={{ duration: 1.4, delay: 0.6, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-500"
                  />
                </div>
                <span className="text-[10px] text-ink-500">Generating…</span>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-ink-800 bg-gradient-to-br from-ink-900 to-ink-950 p-5">
              <div className="flex items-center justify-between">
                <span className="badge-gold text-[10px]">
                  <Star className="h-3 w-3" /> Premium
                </span>
                <span className="text-[10px] text-ink-500">Lighthouse 98</span>
              </div>
              <div className="mt-3 font-display text-lg font-bold text-white">
                Brewed for the planet.
              </div>
              <div className="mt-1 text-xs text-ink-400">
                Single-origin coffee, delivered fresh. Cancel anytime.
              </div>
              <div className="mt-3 flex gap-2">
                <div className="rounded-md bg-brand-500 px-3 py-1.5 text-[10px] font-semibold text-ink-950">
                  Start subscription
                </div>
                <div className="rounded-md border border-ink-700 px-3 py-1.5 text-[10px] text-ink-200">
                  See plans
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="aspect-[4/3] rounded-md bg-gradient-to-br from-ink-800 to-ink-900" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute -bottom-4 -right-4 hidden rounded-xl border border-ink-700 bg-ink-900/90 p-3 shadow-card backdrop-blur-md sm:block"
      >
        <div className="flex items-center gap-2 text-xs">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-500/15 text-brand-400">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <div>
            <div className="font-semibold text-white">AI generated</div>
            <div className="text-[10px] text-ink-400">in 24 seconds</div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}