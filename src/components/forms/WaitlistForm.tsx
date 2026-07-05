import { useState, type FormEvent } from 'react'
import { ArrowRight, Check, Loader2, AlertCircle } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { isValidEmail } from '../../lib/utils'
import { useWaitlistCount } from '../../hooks/useWaitlistCount'

const useCases = [
  { value: 'portfolio', label: 'Portfolio' },
  { value: 'business', label: 'Business site' },
  { value: 'store', label: 'Online store' },
  { value: 'blog', label: 'Blog / CMS' },
  { value: 'agency', label: 'Agency client work' },
  { value: 'other', label: 'Something else' },
]

type Status = 'idle' | 'loading' | 'success' | 'error'

export function WaitlistForm() {
  const [email, setEmail] = useState('')
  const [fullName, setFullName] = useState('')
  const [useCase, setUseCase] = useState('portfolio')
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')
  const { count, loading: countLoading } = useWaitlistCount()

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!isValidEmail(email)) {
      setStatus('error')
      setMessage('Please enter a valid email address.')
      return
    }
    setStatus('loading')
    setMessage('')
    try {
      const { error } = await supabase.from('waitlist').insert({
        email: email.trim().toLowerCase(),
        full_name: fullName.trim() || null,
        use_case: useCase,
        referral_source: typeof document !== 'undefined' ? document.referrer || null : null,
        metadata: {
          source: 'landing_waitlist',
          path: typeof window !== 'undefined' ? window.location.pathname : '/',
        },
      })
      if (error) {
        if (error.code === '23505') {
          setStatus('success')
          setMessage("You're already on the list — we'll be in touch soon.")
          return
        }
        throw error
      }
      setStatus('success')
      setMessage("You're in. Watch your inbox for early access.")
    } catch {
      setStatus('error')
      setMessage('Something went wrong. Please try again.')
    }
  }

  if (status === 'success') {
    return (
      <div className="card p-6 sm:p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-500/15 text-brand-400">
          <Check className="h-6 w-6" />
        </div>
        <h3 className="h4 mt-4">You're on the list</h3>
        <p className="mt-2 text-sm text-ink-300">{message}</p>
        <p className="mt-4 text-xs text-ink-500">
          {countLoading ? 'Loading' : `${(count + 1).toLocaleString()} founders already joined`}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="card p-6 sm:p-8" noValidate>
      <div className="flex items-center justify-between">
        <h3 className="h4">Join the early access waitlist</h3>
        <span className="badge-brand">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-400 animate-pulse-soft" />
          {countLoading ? '…' : `${count.toLocaleString()} joined`}
        </span>
      </div>
      <p className="mt-2 text-sm text-ink-400">
        Get priority access, free AI credits at launch, and a personal onboarding call.
      </p>

      <div className="mt-6 space-y-4">
        <div>
          <label className="label" htmlFor="wl-name">Full name <span className="text-ink-600">(optional)</span></label>
          <input
            id="wl-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter Your Name"
            className="input"
            autoComplete="name"
          />
        </div>
        <div>
          <label className="label" htmlFor="wl-email">Email address</label>
          <input
            id="wl-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="input"
            autoComplete="email"
            required
            aria-invalid={status === 'error'}
          />
        </div>
        <div>
          <label className="label" htmlFor="wl-usecase">What do you want to build?</label>
          <select
            id="wl-usecase"
            value={useCase}
            onChange={(e) => setUseCase(e.target.value)}
            className="input cursor-pointer"
          >
            {useCases.map((u) => (
              <option key={u.value} value={u.value} className="bg-ink-900">
                {u.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {status === 'error' && (
        <div className="mt-4 flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{message}</span>
        </div>
      )}

      <button type="submit" disabled={status === 'loading'} className="btn-primary mt-5 w-full group">
        {status === 'loading' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Joining…
          </>
        ) : (
          <>
            Claim my spot
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </button>
      <p className="mt-3 text-center text-xs text-ink-500">
        No spam. Unsubscribe anytime. We'll never share your email.
      </p>
    </form>
  )
}
