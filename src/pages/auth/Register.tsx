import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, User, Loader2, ArrowRight, AlertCircle, Check, Eye, EyeOff } from 'lucide-react'
import { AuthLayout } from '../../components/auth/AuthLayout'
import { useAuth } from '../../context/AuthContext'
import { isValidEmail } from '../../lib/utils'

const pwRules = [
  { test: (p: string) => p.length >= 6, label: 'At least 6 characters' },
  { test: (p: string) => /[A-Z]/.test(p), label: 'One uppercase letter' },
  { test: (p: string) => /[0-9]/.test(p), label: 'One number' },
]

export function Register() {
  const { signUp } = useAuth()
  const navigate = useNavigate()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setInfo('')
    if (!fullName.trim()) {
      setError('Please enter your name.')
      return
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.')
      return
    }
    if (!pwRules.every((r) => r.test(password))) {
      setError('Please meet all password requirements.')
      return
    }
    setLoading(true)
    const { error } = await signUp(email, password, fullName.trim())
    setLoading(false)
    if (error) {
      // If it's the "check your email" message, treat as info and route to login
      if (error.includes('Check your email')) {
        setInfo(error)
        setTimeout(() => navigate('/login', { replace: true }), 2000)
        return
      }
      setError(error)
      return
    }
    navigate('/dashboard', { replace: true })
  }

  const passed = pwRules.filter((r) => r.test(password))

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start building for free. No credit card required."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-brand-400 hover:text-brand-300">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <div>
          <label className="label" htmlFor="reg-name">Full name</label>
          <div className="relative">
            <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
            <input
              id="reg-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Ada Lovelace"
              className="input pl-10"
              autoComplete="name"
              autoFocus
              required
            />
          </div>
        </div>

        <div>
          <label className="label" htmlFor="reg-email">Email</label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
            <input
              id="reg-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="input pl-10"
              autoComplete="email"
              required
            />
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="label !mb-0" htmlFor="reg-pw">Password</label>
            <button
              type="button"
              onClick={() => setShowPw((v) => !v)}
              className="text-xs text-ink-400 hover:text-white"
            >
              {showPw ? 'Hide' : 'Show'}
            </button>
          </div>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
            <input
              id="reg-pw"
              type={showPw ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              className="input pl-10 pr-10"
              autoComplete="new-password"
              required
            />
            <button
              type="button"
              onClick={() => setShowPw((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-500 hover:text-ink-200"
              aria-label={showPw ? 'Hide password' : 'Show password'}
            >
              {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {password.length > 0 && (
            <ul className="mt-2 grid grid-cols-1 gap-1 sm:grid-cols-3">
              {pwRules.map((r) => {
                const ok = r.test(password)
                return (
                  <li
                    key={r.label}
                    className={`flex items-center gap-1.5 text-[11px] ${
                      ok ? 'text-brand-400' : 'text-ink-500'
                    }`}
                  >
                    <span
                      className={`inline-flex h-3.5 w-3.5 items-center justify-center rounded-full ${
                        ok ? 'bg-brand-500/20 text-brand-300' : 'bg-ink-800 text-ink-600'
                      }`}
                    >
                      {ok ? <Check className="h-2.5 w-2.5" /> : <span className="h-1 w-1 rounded-full bg-current" />}
                    </span>
                    {r.label}
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {error && (
          <div className="flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {info && (
          <div className="flex items-start gap-2 rounded-lg border border-brand-500/30 bg-brand-500/10 p-3 text-sm text-brand-300">
            <Check className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{info}</span>
          </div>
        )}

        <button type="submit" disabled={loading} className="btn-primary w-full group">
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Creating account…
            </>
          ) : (
            <>
              Create free account
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>

        <p className="text-center text-xs text-ink-500">
          By signing up, you agree to our{' '}
          <Link to="/" className="underline hover:text-ink-300">Terms</Link> and{' '}
          <Link to="/" className="underline hover:text-ink-300">Privacy Policy</Link>.
        </p>
      </form>
    </AuthLayout>
  )
}
