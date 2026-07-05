import { useState } from 'react'
import { DashboardLayout } from '../../components/dashboard/DashboardLayout'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles,
  Wand2,
  Type,
  Image as ImageIcon,
  Layout,
  Send,
  Loader2,
  Check,
  RefreshCw,
  ChevronRight,
  Palette,
  Smartphone,
  Monitor,
  Eye,
  Rocket,
} from 'lucide-react'

type GenStatus = 'idle' | 'generating' | 'done'

const prompts = [
  'A landing page for a sustainable coffee subscription. Warm, premium, mobile-first.',
  'A portfolio for a freelance photographer. Minimal, dark, large imagery.',
  'A pricing page for a B2B SaaS analytics tool. Trustworthy, conversion-focused.',
  'A business site for a yoga studio. Calm, earthy tones, class schedule.',
]

const layers = [
  { name: 'Hero section', type: 'section', active: true },
  { name: 'Headline', type: 'text', active: false },
  { name: 'Subheadline', type: 'text', active: false },
  { name: 'CTA button', type: 'button', active: false },
  { name: 'Features grid', type: 'section', active: false },
  { name: 'Pricing', type: 'section', active: false },
  { name: 'Testimonials', type: 'section', active: false },
  { name: 'Footer', type: 'section', active: false },
]

const steps = [
  'Analyzing your prompt',
  'Generating brand voice',
  'Building page structure',
  'Writing copy',
  'Selecting images',
  'Optimizing for SEO',
  'Running Lighthouse audit',
  'Finalizing',
]

export function Builder() {
  const [prompt, setPrompt] = useState(prompts[0])
  const [status, setStatus] = useState<GenStatus>('idle')
  const [stepIdx, setStepIdx] = useState(0)
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop')

  const generate = async () => {
    setStatus('generating')
    setStepIdx(0)
    const interval = setInterval(() => {
      setStepIdx((i) => {
        if (i >= steps.length - 1) {
          clearInterval(interval)
          setStatus('done')
          return i
        }
        return i + 1
      })
    }, 380)
  }

  return (
    <DashboardLayout title="AI Builder">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">AI Builder</h1>
        <p className="mt-1 text-sm text-ink-400">Describe what you want. Watch the AI build it.</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
        <div className="space-y-4">
          <div className="card p-5">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-brand-500/30 bg-brand-500/10 text-brand-300">
                <Sparkles className="h-4.5 w-4.5" />
              </span>
              <div>
                <h3 className="font-display text-base font-semibold text-white">AI prompt</h3>
                <p className="text-xs text-ink-400">Plain English. Be specific.</p>
              </div>
            </div>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={4}
              className="input mt-4 resize-y"
              placeholder="Describe the page you want to build…"
            />
            <div className="mt-3 flex flex-wrap gap-1.5">
              {prompts.map((p, i) => (
                <button
                  key={i}
                  onClick={() => setPrompt(p)}
                  className="rounded-md border border-ink-800 bg-ink-900/60 px-2.5 py-1 text-[11px] text-ink-400 transition-colors hover:border-ink-700 hover:text-ink-200"
                >
                  {p.split('.')[0]}
                </button>
              ))}
            </div>
            <button
              onClick={generate}
              disabled={status === 'generating' || !prompt.trim()}
              className="btn-primary mt-4 w-full"
            >
              {status === 'generating' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Generating…
                </>
              ) : (
                <>
                  <Wand2 className="h-4 w-4" />
                  Generate site
                </>
              )}
            </button>
          </div>

          <AnimatePresence>
            {status === 'generating' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="card p-5"
              >
                <h3 className="font-display text-sm font-semibold text-white">Generation progress</h3>
                <ul className="mt-3 space-y-2">
                  {steps.map((s, i) => {
                    const done = i < stepIdx
                    const current = i === stepIdx
                    return (
                      <li key={s} className="flex items-center gap-2.5 text-xs">
                        <span
                          className={`inline-flex h-5 w-5 items-center justify-center rounded-full border ${
                            done
                              ? 'border-brand-500/40 bg-brand-500/20 text-brand-300'
                              : current
                              ? 'border-accent-500/40 bg-accent-500/20 text-accent-300'
                              : 'border-ink-700 bg-ink-900 text-ink-500'
                          }`}
                        >
                          {done ? (
                            <Check className="h-3 w-3" />
                          ) : current ? (
                            <Loader2 className="h-3 w-3 animate-spin" />
                          ) : (
                            <span className="h-1 w-1 rounded-full bg-current" />
                          )}
                        </span>
                        <span className={done || current ? 'text-ink-200' : 'text-ink-500'}>{s}</span>
                      </li>
                    )
                  })}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="card p-5">
            <h3 className="font-display text-sm font-semibold text-white">Layers</h3>
            <ul className="mt-3 space-y-1">
              {layers.map((l, i) => (
                <motion.li
                  key={l.name}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: status === 'done' || i < stepIdx / 2 ? 1 : 0.4, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-xs ${
                    l.active ? 'bg-brand-500/15 text-brand-300' : 'text-ink-400'
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${l.active ? 'bg-brand-400' : 'bg-ink-600'}`} />
                  {l.name}
                  <ChevronRight className="ml-auto h-3 w-3 text-ink-600" />
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="card p-5">
            <h3 className="font-display text-sm font-semibold text-white">AI tools</h3>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {[
                { icon: Type, label: 'Rewrite' },
                { icon: ImageIcon, label: 'Image' },
                { icon: Layout, label: 'Layout' },
                { icon: Palette, label: 'Restyle' },
              ].map((t) => (
                <button
                  key={t.label}
                  className="card-hover flex items-center gap-2 p-3 text-xs text-ink-200"
                >
                  <t.icon className="h-4 w-4 text-brand-300" />
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-ink-800 bg-ink-900/60 px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 rounded-md bg-ink-800/80 px-3 py-1 text-xs text-ink-400">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-400 animate-pulse-soft" />
                brewedcoffee.co
              </div>
            </div>
            <div className="flex items-center gap-1">
              <div className="inline-flex items-center gap-0.5 rounded-lg border border-ink-800 bg-ink-900/60 p-0.5">
                <button
                  onClick={() => setDevice('desktop')}
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors ${
                    device === 'desktop' ? 'bg-ink-700 text-white' : 'text-ink-400 hover:text-white'
                  }`}
                  aria-label="Desktop"
                >
                  <Monitor className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setDevice('mobile')}
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors ${
                    device === 'mobile' ? 'bg-ink-700 text-white' : 'text-ink-400 hover:text-white'
                  }`}
                  aria-label="Mobile"
                >
                  <Smartphone className="h-3.5 w-3.5" />
                </button>
              </div>
              <button className="btn-ghost px-3 py-1.5 text-xs">
                <Eye className="h-3.5 w-3.5" />
                Preview
              </button>
              <button className="btn-primary px-3 py-1.5 text-xs">
                <Rocket className="h-3.5 w-3.5" />
                Publish
              </button>
            </div>
          </div>

          <div className="relative bg-ink-950 p-6 sm:p-10">
            <div className="absolute inset-0 grid-bg opacity-20" />
            <div className={`relative mx-auto transition-all duration-300 ${device === 'mobile' ? 'max-w-[380px]' : 'max-w-3xl'}`}>
              <AnimatePresence mode="wait">
                {status === 'idle' && (
                  <motion.div
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[420px] flex-col items-center justify-center text-center"
                  >
                    <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-500/30 bg-brand-500/10 text-brand-300">
                      <Sparkles className="h-7 w-7" />
                    </span>
                    <h3 className="h4 mt-5">Describe your site to begin</h3>
                    <p className="mt-2 max-w-sm text-sm text-ink-400">
                      The AI will generate a complete, editable page from your prompt. You can refine it visually afterward.
                    </p>
                    <button onClick={generate} className="btn-primary mt-6">
                      <Wand2 className="h-4 w-4" />
                      Generate with AI
                    </button>
                  </motion.div>
                )}

                {status === 'generating' && (
                  <motion.div
                    key="generating"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[420px] flex-col items-center justify-center text-center"
                  >
                    <div className="relative">
                      <span className="inline-flex h-20 w-20 items-center justify-center rounded-2xl border border-brand-500/30 bg-brand-500/10 text-brand-300">
                        <Loader2 className="h-9 w-9 animate-spin" />
                      </span>
                      <motion.span
                        className="absolute -inset-2 -z-10 rounded-3xl bg-brand-500/20 blur-xl"
                        animate={{ opacity: [0.4, 0.8, 0.4] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                    </div>
                    <h3 className="h4 mt-6">{steps[stepIdx]}…</h3>
                    <p className="mt-2 text-sm text-ink-400">This usually takes 20–30 seconds.</p>
                    <div className="mt-6 h-1.5 w-64 overflow-hidden rounded-full bg-ink-800">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-500"
                        animate={{ width: `${((stepIdx + 1) / steps.length) * 100}%` }}
                        transition={{ duration: 0.4 }}
                      />
                    </div>
                  </motion.div>
                )}

                {status === 'done' && (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="rounded-xl border border-ink-800 bg-gradient-to-br from-ink-900 to-ink-950 p-6 sm:p-8"
                    >
                      <div className="flex items-center justify-between">
                        <span className="badge-gold">
                          <Sparkles className="h-3 w-3" /> AI generated
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-ink-400">
                          <Check className="h-3 w-3 text-brand-400" /> Lighthouse 98
                        </span>
                      </div>
                      <h2 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
                        Brewed for the planet.
                      </h2>
                      <p className="mt-2 text-sm text-ink-300">
                        Single-origin coffee, delivered fresh from sustainable farms. Cancel anytime.
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        <span className="rounded-md bg-brand-500 px-4 py-2 text-xs font-semibold text-ink-950">
                          Start subscription
                        </span>
                        <span className="rounded-md border border-ink-700 px-4 py-2 text-xs text-ink-200">
                          See plans
                        </span>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25 }}
                      className="grid gap-3 sm:grid-cols-3"
                    >
                      {['Ethically sourced', 'Freshly roasted', 'Carbon neutral'].map((f, i) => (
                        <div key={f} className="rounded-xl border border-ink-800 bg-ink-900/60 p-4">
                          <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500/15 text-brand-300">
                            <Check className="h-4 w-4" />
                          </div>
                          <div className="mt-3 text-sm font-semibold text-white">{f}</div>
                          <div className="mt-1 text-xs text-ink-400">
                            {['From $19/mo', 'Roasted to order', 'Free shipping'][i]}
                          </div>
                        </div>
                      ))}
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="rounded-xl border border-ink-800 bg-ink-900/60 p-6"
                    >
                      <div className="text-xs font-semibold uppercase tracking-wider text-ink-500">Pricing</div>
                      <div className="mt-3 grid gap-3 sm:grid-cols-3">
                        {[
                          { name: 'Sampler', price: '$19', desc: '250g / 2 weeks' },
                          { name: 'Daily', price: '$32', desc: '500g / 2 weeks', featured: true },
                          { name: 'Office', price: '$78', desc: '1.5kg / 2 weeks' },
                        ].map((p) => (
                          <div
                            key={p.name}
                            className={`rounded-lg border p-4 ${
                              p.featured ? 'border-brand-500/50 bg-brand-500/10' : 'border-ink-800 bg-ink-950/60'
                            }`}
                          >
                            <div className="text-xs text-ink-400">{p.name}</div>
                            <div className="mt-1 font-display text-xl font-bold text-white">{p.price}</div>
                            <div className="text-[10px] text-ink-500">{p.desc}</div>
                          </div>
                        ))}
                      </div>
                    </motion.div>

                    <div className="flex items-center justify-between rounded-xl border border-ink-800 bg-ink-900/60 p-4">
                      <div className="flex items-center gap-2 text-xs text-ink-300">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand-500/15 text-brand-300">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        Generation complete in 24s
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={generate} className="btn-ghost px-3 py-1.5 text-xs">
                          <RefreshCw className="h-3.5 w-3.5" />
                          Regenerate
                        </button>
                        <button className="btn-secondary px-3 py-1.5 text-xs">
                          <Send className="h-3.5 w-3.5" />
                          Refine with AI
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
