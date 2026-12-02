import { useCallback, useEffect, useState } from 'react'
import { adminMe } from '../../lib/enquiryApi'

export function useAdminSession() {
  const [authenticated, setAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    setLoading(true)
    const ok = await adminMe()
    setAuthenticated(ok)
    setLoading(false)
    return ok
  }, [])

  useEffect(() => {
    let cancelled = false
    void adminMe().then((ok) => {
      if (cancelled) return
      setAuthenticated(ok)
      setLoading(false)
    })
    return () => {
      cancelled = true
    }
  }, [])

  return { authenticated, loading, refresh }
}
