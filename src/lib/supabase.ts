import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string

if (!supabaseUrl || !supabaseAnonKey) {
  // eslint-disable-next-line no-console
  console.warn('Supabase env vars missing. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.')
}

export const supabase = createClient(supabaseUrl ?? '', supabaseAnonKey ?? '', {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    storageKey: 'launchforge-auth',
  },
})

export type WaitlistRow = {
  id: string
  email: string
  full_name: string | null
  use_case: string | null
  referral_source: string | null
  status: string
  metadata: Record<string, unknown>
  created_at: string
}

export type ContactRow = {
  id: string
  name: string
  email: string
  company: string | null
  topic: string | null
  message: string
  status: string
  metadata: Record<string, unknown>
  created_at: string
}
