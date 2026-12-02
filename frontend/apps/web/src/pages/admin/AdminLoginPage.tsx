import { useState, type FormEvent } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { Button } from '../../components/ui'
import { site } from '../../data/site'
import { adminLogin } from '../../lib/enquiryApi'
import { useAdminSession } from './useAdminSession'

const fieldClass =
  'w-full rounded-md border border-mist bg-white px-3 py-2.5 text-sm text-ink outline-none ring-electric/30 focus:ring-2'

export function AdminLoginPage() {
  const { authenticated, loading, refresh } = useAdminSession()
  const location = useLocation()
  const from =
    (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ??
    '/admin'

  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (loading) {
    return <p className="p-8 text-muted">Loading…</p>
  }

  if (authenticated) {
    return <Navigate to={from} replace />
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      await adminLogin(password)
      await refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign-in failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="grid-atmosphere relative flex min-h-svh items-center justify-center px-4 py-16 text-white">
      <div className="scanlines pointer-events-none absolute inset-0" />
      <form
        onSubmit={onSubmit}
        className="relative w-full max-w-md rounded-xl border border-white/15 bg-navy-deep/80 p-6 shadow-xl backdrop-blur md:p-8"
      >
        <p className="font-display text-xs font-semibold tracking-[0.24em] text-cyan uppercase">
          {site.name}
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold">Admin sign in</h1>
        <p className="mt-2 text-sm text-white/70">
          Enter the admin password to review website enquiries.
        </p>

        <label className="mt-6 block text-sm">
          <span className="mb-1.5 block font-medium text-white/90">Password</span>
          <input
            className={fieldClass}
            type="password"
            name="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>

        {error ? <p className="mt-3 text-sm text-red-300">{error}</p> : null}

        <Button type="submit" className="mt-6 w-full" disabled={submitting}>
          {submitting ? 'Signing in…' : 'Sign in'}
        </Button>
      </form>
    </main>
  )
}
