import { useState, type FormEvent } from 'react'
import { ArrowRight, Check, Loader2, AlertCircle } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { isValidEmail } from '../../lib/utils'

const topics = [
  { value: 'sales', label: 'Sales — I want to buy' },
  { value: 'support', label: 'Support — I need help' },
  { value: 'partnership', label: 'Partnership — let\'s integrate' },
  { value: 'press', label: 'Press / media' },
  { value: 'other', label: 'Other' },
]

type Status = 'idle' | 'loading' | 'success' | 'error'

export function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [topic, setTopic] = useState('sales')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [feedback, setFeedback] = useState('')

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !isValidEmail(email) || !message.trim()) {
      setStatus('error')
      setFeedback('Please fill in your name, a valid email, and a message.')
      return
    }
    setStatus('loading')
    setFeedback('')
    try {
      const { error } = await supabase.from('contact_submissions').insert({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        company: company.trim() || null,
        topic,
        message: message.trim(),
        metadata: { source: 'landing_contact' },
      })
      if (error) throw error
      setStatus('success')
      setFeedback('Thanks for reaching out. Our team will reply within 24 hours.')
      setName('')
      setEmail('')
      setCompany('')
      setMessage('')
    } catch {
      setStatus('error')
      setFeedback('Something went wrong. Please email hello@launchforge.ai directly.')
    }
  }

  if (status === 'success') {
    return (
      <div className="card p-6 sm:p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-500/15 text-brand-400">
          <Check className="h-6 w-6" />
        </div>
        <h3 className="h4 mt-4">Message sent</h3>
        <p className="mt-2 text-sm text-ink-300">{feedback}</p>
        <button onClick={() => setStatus('idle')} className="btn-secondary mt-5">
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="card p-6 sm:p-8" noValidate>
      <h3 className="h4">Send us a message</h3>
      <p className="mt-2 text-sm text-ink-400">
        We typically reply within 24 hours, Monday to Friday.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="c-name">Full name</label>
          <input
            id="c-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter Your Name"
            className="input"
            autoComplete="name"
            required
          />
        </div>
        <div>
          <label className="label" htmlFor="c-email">Email</label>
          <input
            id="c-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="input"
            autoComplete="email"
            required
          />
        </div>
        <div>
          <label className="label" htmlFor="c-company">Company <span className="text-ink-600">(optional)</span></label>
          <input
            id="c-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Acme Inc."
            className="input"
          />
        </div>
        <div>
          <label className="label" htmlFor="c-topic">Topic</label>
          <select
            id="c-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="input cursor-pointer"
          >
            {topics.map((t) => (
              <option key={t.value} value={t.value} className="bg-ink-900">
                {t.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label className="label" htmlFor="c-message">Message</label>
        <textarea
          id="c-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what you're working on…"
          rows={5}
          className="input resize-y"
          required
        />
      </div>

      {status === 'error' && (
        <div className="mt-4 flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      <button type="submit" disabled={status === 'loading'} className="btn-primary mt-5 w-full group">
        {status === 'loading' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Send message
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </button>
    </form>
  )
}
