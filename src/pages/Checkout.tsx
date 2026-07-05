import { useState, type FormEvent, useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  Check,
  CreditCard,
  Loader2,
  Lock,
  ShieldCheck,
  Sparkles,
  AlertCircle,
  Calendar,
  Loader as CardIcon,
} from 'lucide-react'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../lib/supabase'
import { cn, formatCurrency } from '../lib/utils'

type Cycle = 'monthly' | 'yearly'

const planDefs: Record<string, { name: string; monthly: number; yearly: number; tagline: string }> = {
  starter: { name: 'Starter', monthly: 19, yearly: 15, tagline: 'For your first real site' },
  pro: { name: 'Pro', monthly: 49, yearly: 39, tagline: 'For freelancers & founders' },
  team: { name: 'Team', monthly: 99, yearly: 79, tagline: 'For small teams & startups' },
  agency: { name: 'Agency', monthly: 249, yearly: 199, tagline: 'For agencies & studios' },
}

const planOrder = ['starter', 'pro', 'team', 'agency']

type Status = 'idle' | 'processing' | 'success' | 'error'

export function Checkout() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const initialPlan = params.get('plan') ?? 'pro'
  const initialCycle = (params.get('cycle') as Cycle) ?? 'yearly'

  const [plan, setPlan] = useState<string>(planOrder.includes(initialPlan) ? initialPlan : 'pro')
  const [cycle, setCycle] = useState<Cycle>(initialCycle === 'monthly' ? 'monthly' : 'yearly')
  const [email, setEmail] = useState(user?.email ?? '')
  const [cardName, setCardName] = useState(user?.user_metadata?.full_name ?? '')
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvc, setCvc] = useState('')
  const [zip, setZip] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [orderId, setOrderId] = useState<string | null>(null)

  useEffect(() => {
    if (user?.email) setEmail(user.email)
    if (user?.user_metadata?.full_name) setCardName(user.user_metadata.full_name)
  }, [user])

  const selected = planDefs[plan]
  const price = cycle === 'monthly' ? selected.monthly : selected.yearly
  const amountCents = price * 100
  const today = formatCurrency(price)
  const periodEnd = new Date()
  periodEnd.setDate(periodEnd.getDate() + (cycle === 'yearly' ? 365 : 30))

  const formatCardNumber = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 16)
    return digits.replace(/(.{4})/g, '$1 ').trim()
  }
  const formatExpiry = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 4)
    if (digits.length <= 2) return digits
    return `${digits.slice(0, 2)}/${digits.slice(2)}`
  }

  const validate = (): string | null => {
    if (!cardName.trim()) return 'Name on card is required.'
    const digits = cardNumber.replace(/\s/g, '')
    if (digits.length < 13 || digits.length > 19) return 'Enter a valid card number.'
    if (!/^\d{2}\/\d{2}$/.test(expiry)) return 'Expiry must be MM/YY.'
    const [mm, yy] = expiry.split('/').map((n) => parseInt(n, 10))
    if (mm < 1 || mm > 12) return 'Invalid expiry month.'
    if (cvc.length < 3) return 'CVC must be at least 3 digits.'
    if (zip.length < 4) return 'ZIP / postal code is required.'
    return null
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    const v = validate()
    if (v) {
      setError(v)
      return
    }
    if (!user) {
      navigate('/login', { state: { from: '/checkout' } })
      return
    }
    setStatus('processing')

    try {
      const digits = cardNumber.replace(/\s/g, '')
      const last4 = digits.slice(-4)
      const brand = detectBrand(digits)

      const { data: order, error: orderErr } = await supabase
        .from('orders')
        .insert({
          user_id: user.id,
          plan,
          cycle,
          amount_cents: amountCents,
          currency: 'usd',
          status: 'paid',
          payment_method: { brand, last4, exp: expiry },
          provider: 'simulated',
          provider_session_id: `sim_${Date.now()}`,
          metadata: { source: 'checkout' },
        })
        .select('id')
        .single()

      if (orderErr) throw orderErr

      const { error: subErr } = await supabase.from('subscriptions').insert({
        user_id: user.id,
        plan,
        cycle,
        status: 'active',
        current_period_end: periodEnd.toISOString(),
        cancel_at_period_end: false,
        order_id: order.id,
        metadata: { source: 'checkout' },
      })

      if (subErr) throw subErr

      setOrderId(order.id)
      setStatus('success')
    } catch {
      setStatus('error')
      setError('Payment could not be processed. Please try again.')
    }
  }

  if (status === 'success') {
    return (
      <>
        <Header />
        <main className="container-page flex min-h-[80vh] items-center justify-center py-20">
          <div className="w-full max-w-md text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-500/40 bg-brand-500/15 text-brand-400">
              <Check className="h-8 w-8" />
            </div>
            <h1 className="h2 mt-6">You're all set!</h1>
            <p className="lead mt-3">
              Your <span className="font-semibold text-white">{selected.name}</span> plan is active.
              Welcome to LaunchForge AI.
            </p>
            <div className="card mt-6 p-5 text-left text-sm">
              <div className="flex items-center justify-between border-b border-ink-800 pb-3">
                <span className="text-ink-400">Plan</span>
                <span className="font-medium text-white">{selected.name}</span>
              </div>
              <div className="flex items-center justify-between border-b border-ink-800 py-3">
                <span className="text-ink-400">Billing</span>
                <span className="font-medium text-white capitalize">{cycle}</span>
              </div>
              <div className="flex items-center justify-between border-b border-ink-800 py-3">
                <span className="text-ink-400">Amount</span>
                <span className="font-medium text-white">{today} / {cycle === 'monthly' ? 'mo' : 'mo, billed yearly'}</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-ink-400">Renews</span>
                <span className="font-medium text-white">{periodEnd.toLocaleDateString()}</span>
              </div>
              <div className="mt-2 rounded-lg border border-ink-800 bg-ink-900/60 px-3 py-2 text-xs text-ink-500">
                Order ID: <span className="font-mono text-ink-300">{orderId?.slice(0, 8)}</span>
              </div>
            </div>
            <Link to="/dashboard" className="btn-primary mt-6 w-full">
              Go to dashboard
            </Link>
            <Link to="/" className="btn-ghost mt-2 w-full">
              Back to site
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="container-page py-12 sm:py-16">
        <div className="mb-8">
          <Link to="/#pricing" className="inline-flex items-center gap-1.5 text-sm text-ink-400 hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            Back to pricing
          </Link>
          <h1 className="h2 mt-4">Checkout</h1>
          <p className="lead mt-2">
            Upgrade your plan. Cancel anytime. Secure payment, encrypted in transit.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
          <div className="space-y-6">
            <section className="card p-6">
              <h3 className="font-display text-base font-semibold text-white">1. Choose your plan</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {planOrder.map((p) => {
                  const def = planDefs[p]
                  const planPrice = cycle === 'monthly' ? def.monthly : def.yearly
                  const active = plan === p
                  return (
                    <button
                      key={p}
                      onClick={() => setPlan(p)}
                      className={cn(
                        'relative rounded-xl border p-4 text-left transition-all',
                        active
                          ? 'border-brand-500/60 bg-brand-500/10 shadow-glow'
                          : 'border-ink-800 bg-ink-900/60 hover:border-ink-700',
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-base font-semibold text-white">{def.name}</span>
                        {active && (
                          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand-500 text-ink-950">
                            <Check className="h-3 w-3" />
                          </span>
                        )}
                      </div>
                      <div className="mt-1 text-xs text-ink-400">{def.tagline}</div>
                      <div className="mt-3 flex items-end gap-1">
                        <span className="font-display text-2xl font-bold text-white">${planPrice}</span>
                        <span className="mb-1 text-xs text-ink-400">/mo</span>
                      </div>
                    </button>
                  )
                })}
              </div>

              <div className="mt-4 flex items-center gap-2">
                <div className="inline-flex items-center gap-1 rounded-xl border border-ink-800 bg-ink-900/60 p-1">
                  <button
                    onClick={() => setCycle('monthly')}
                    className={cn(
                      'rounded-lg px-3 py-1.5 text-xs font-medium transition-colors',
                      cycle === 'monthly' ? 'bg-ink-700 text-white' : 'text-ink-400 hover:text-white',
                    )}
                  >
                    Monthly
                  </button>
                  <button
                    onClick={() => setCycle('yearly')}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors',
                      cycle === 'yearly' ? 'bg-ink-700 text-white' : 'text-ink-400 hover:text-white',
                    )}
                  >
                    Yearly
                    <span className="badge-brand text-[10px]">Save 20%</span>
                  </button>
                </div>
              </div>
            </section>

            <form onSubmit={onSubmit} className="card p-6" noValidate>
              <h3 className="font-display text-base font-semibold text-white">2. Payment details</h3>
              <p className="mt-1 text-xs text-ink-400">
                <Lock className="mr-1 inline h-3 w-3" />
                Encrypted with TLS. We never store your full card number.
              </p>

              <div className="mt-4 space-y-4">
                <div>
                  <label className="label" htmlFor="ck-email">Email</label>
                  <input
                    id="ck-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input"
                    placeholder="you@company.com"
                    required
                  />
                </div>
                <div>
                  <label className="label" htmlFor="ck-name">Name on card</label>
                  <input
                    id="ck-name"
                    type="text"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    className="input"
                    placeholder="Ada Lovelace"
                    autoComplete="cc-name"
                    required
                  />
                </div>
                <div>
                  <label className="label" htmlFor="ck-card">Card number</label>
                  <div className="relative">
                    <CreditCard className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
                    <input
                      id="ck-card"
                      type="text"
                      inputMode="numeric"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                      className="input pl-10"
                      placeholder="4242 4242 4242 4242"
                      autoComplete="cc-number"
                      required
                    />
                    {cardNumber && (
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-ink-400">
                        {detectBrand(cardNumber.replace(/\s/g, ''))}
                      </span>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <div>
                    <label className="label" htmlFor="ck-exp">Expiry</label>
                    <div className="relative">
                      <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
                      <input
                        id="ck-exp"
                        type="text"
                        inputMode="numeric"
                        value={expiry}
                        onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                        className="input pl-10"
                        placeholder="MM/YY"
                        autoComplete="cc-exp"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="label" htmlFor="ck-cvc">CVC</label>
                    <input
                      id="ck-cvc"
                      type="text"
                      inputMode="numeric"
                      value={cvc}
                      onChange={(e) => setCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      className="input"
                      placeholder="123"
                      autoComplete="cc-csc"
                      required
                    />
                  </div>
                  <div>
                    <label className="label" htmlFor="ck-zip">ZIP</label>
                    <input
                      id="ck-zip"
                      type="text"
                      value={zip}
                      onChange={(e) => setZip(e.target.value.slice(0, 10))}
                      className="input"
                      placeholder="94103"
                      autoComplete="postal-code"
                      required
                    />
                  </div>
                </div>
              </div>

              {error && (
                <div className="mt-4 flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button type="submit" disabled={status === 'processing'} className="btn-primary mt-5 w-full group">
                {status === 'processing' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Processing payment…
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4" />
                    Pay {today} & start subscription
                  </>
                )}
              </button>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-ink-500">
                <ShieldCheck className="h-3.5 w-3.5 text-brand-400" />
                14-day money-back guarantee. Cancel anytime.
              </p>
            </form>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="card p-6">
              <h3 className="font-display text-base font-semibold text-white">Order summary</h3>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-white">{selected.name} plan</div>
                  <div className="text-xs text-ink-400">{cycle === 'yearly' ? 'Billed annually' : 'Billed monthly'}</div>
                </div>
                <span className="badge-brand">
                  <Sparkles className="h-3 w-3" />
                  {selected.name}
                </span>
              </div>

              <ul className="mt-5 space-y-2.5 border-t border-ink-800 pt-5 text-sm">
                {[
                  'All builder features',
                  'Custom domain',
                  'AI generations included',
                  'Remove LaunchForge branding',
                  'Priority support',
                ].map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-ink-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-5 space-y-2 border-t border-ink-800 pt-5 text-sm">
                <div className="flex items-center justify-between text-ink-400">
                  <span>Subtotal</span>
                  <span className="text-ink-200">{today}</span>
                </div>
                <div className="flex items-center justify-between text-ink-400">
                  <span>Tax</span>
                  <span className="text-ink-200">$0.00</span>
                </div>
                <div className="flex items-center justify-between border-t border-ink-800 pt-3 text-base font-semibold text-white">
                  <span>Total {cycle === 'yearly' ? '/ year' : '/ month'}</span>
                  <span>{cycle === 'yearly' ? formatCurrency(price * 12) : today}</span>
                </div>
              </div>

              <div className="mt-5 rounded-lg border border-ink-800 bg-ink-900/60 p-3 text-xs text-ink-400">
                <div className="flex items-center gap-2 text-ink-200">
                  <CardIcon className="h-3.5 w-3.5" />
                  Test mode — use any 16-digit number, e.g. 4242 4242 4242 4242
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-4 text-xs text-ink-500">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5" /> PCI-DSS
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5" /> TLS 1.3
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5" /> 14-day refund
              </span>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  )
}

function detectBrand(digits: string): string {
  if (!digits) return ''
  if (/^4/.test(digits)) return 'Visa'
  if (/^5[1-5]/.test(digits) || /^2[2-7]/.test(digits)) return 'Mastercard'
  if (/^3[47]/.test(digits)) return 'Amex'
  if (/^6/.test(digits)) return 'Discover'
  return 'Card'
}
