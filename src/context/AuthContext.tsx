import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Session, User } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'

type AuthState = {
  user: User | null
  session: Session | null
  loading: boolean
}

type AuthContextValue = AuthState & {
  signUp: (email: string, password: string, fullName?: string) => Promise<{ error: string | null }>
  signIn: (email: string, password: string) => Promise<{ error: string | null }>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({ user: null, session: null, loading: true })

  useEffect(() => {
    let active = true

    const init = async () => {
      try {
        const { data, error } = await supabase.auth.getSession()
        if (!active) return
        if (error) {
          setState({ user: null, session: null, loading: false })
          return
        }
        setState({ user: data.session?.user ?? null, session: data.session, loading: false })
      } catch {
        if (active) setState({ user: null, session: null, loading: false })
      }
    }

    init()

    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return
      // Wrap async work to avoid deadlock inside the synchronous callback
      ;(async () => {
        if (event === 'SIGNED_OUT') {
          setState({ user: null, session: null, loading: false })
        } else {
          setState({ user: session?.user ?? null, session, loading: false })
        }
      })()
    })

    return () => {
      active = false
      sub.subscription.unsubscribe()
    }
  }, [])

  const signUp: AuthContextValue['signUp'] = async (email, password, fullName) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: { data: { full_name: fullName ?? '' } },
      })
      if (error) return { error: translateError(error.message) }
      // If email confirmation is disabled, a session is returned immediately.
      // If enabled, data.user exists but session is null and the user must confirm.
      if (data.user && !data.session) {
        return { error: 'Check your email to confirm your account, then sign in.' }
      }
      return { error: null }
    } catch {
      return { error: 'Could not create your account. Please try again.' }
    }
  }

  const signIn: AuthContextValue['signIn'] = async (email, password) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      })
      if (error) return { error: translateError(error.message) }
      if (!data.session) return { error: 'Sign-in failed. Please try again.' }
      return { error: null }
    } catch {
      return { error: 'Could not sign you in. Please try again.' }
    }
  }

  const signOut = async () => {
    await supabase.auth.signOut()
    setState({ user: null, session: null, loading: false })
  }

  return (
    <AuthContext.Provider value={{ ...state, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

function translateError(msg: string): string {
  const m = msg.toLowerCase()
  if (m.includes('invalid login')) return 'Incorrect email or password.'
  if (m.includes('user already registered')) return 'An account with this email already exists.'
  if (m.includes('email not confirmed')) return 'Please confirm your email before signing in.'
  if (m.includes('password should be at least')) return 'Password must be at least 6 characters.'
  if (m.includes('unable to validate email')) return 'Please enter a valid email address.'
  if (m.includes('rate limit')) return 'Too many attempts. Please wait a moment and try again.'
  return msg
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
