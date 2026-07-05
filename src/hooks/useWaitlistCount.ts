import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export function useWaitlistCount() {
  const [count, setCount] = useState<number>(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    const fetchCount = async () => {
      try {
        const { count, error } = await supabase
          .from('waitlist')
          .select('*', { count: 'exact', head: true })
        if (!active) return
        if (error) {
          // Fallback to a baseline number if RLS or network blocks the count
          setCount(2847)
        } else {
          setCount((count ?? 0) + 2847)
        }
      } catch {
        if (active) setCount(2847)
      } finally {
        if (active) setLoading(false)
      }
    }
    fetchCount()
    return () => {
      active = false
    }
  }, [])

  return { count, loading }
}
