import { useEffect, useState } from 'react'
import { Button } from '../../components/ui'
import { site } from '../../data/site'
import {
  adminLogout,
  listEnquiries,
  type EnquiryRecord,
} from '../../lib/enquiryApi'

function formatWhen(value: string) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

export function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    let cancelled = false
    void (async () => {
      try {
        const rows = await listEnquiries()
        if (cancelled) return
        setEnquiries(rows)
        setSelectedId(rows[0]?.id ?? null)
        setError(null)
      } catch (err) {
        if (cancelled) return
        setError(err instanceof Error ? err.message : 'Failed to load enquiries')
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const selected = enquiries.find((row) => row.id === selectedId) ?? null

  async function refresh() {
    setRefreshing(true)
    setError(null)
    try {
      const rows = await listEnquiries()
      setEnquiries(rows)
      setSelectedId((current) =>
        current && rows.some((row) => row.id === current)
          ? current
          : (rows[0]?.id ?? null),
      )
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load enquiries')
    } finally {
      setRefreshing(false)
    }
  }

  async function signOut() {
    await adminLogout()
    window.location.assign('/admin/login')
  }

  return (
    <main className="min-h-svh bg-[linear-gradient(180deg,#f4f7fb_0%,#ffffff_40%)]">
      <header className="border-b border-mist bg-navy text-white">
        <div className="container-ds flex flex-wrap items-center justify-between gap-4 py-5">
          <div>
            <p className="font-display text-xs font-semibold tracking-[0.24em] text-cyan uppercase">
              {site.name}
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold">Enquiry inbox</h1>
            <p className="mt-1 text-sm text-white/70">Persisted in Vercel Blob</p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="ghost"
              onClick={() => void refresh()}
              disabled={refreshing || loading}
            >
              Refresh
            </Button>
            <Button type="button" variant="secondary" onClick={() => void signOut()}>
              Sign out
            </Button>
          </div>
        </div>
      </header>

      <div className="container-ds py-8">
        {error ? <p className="mb-4 text-sm text-red-600">{error}</p> : null}
        {loading ? <p className="text-sm text-muted">Loading enquiries…</p> : null}

        {!loading && enquiries.length === 0 ? (
          <p className="rounded-xl border border-mist bg-white p-6 text-sm text-muted">
            No enquiries yet. Submissions from the public enquiry forms will appear here.
          </p>
        ) : null}

        {enquiries.length > 0 ? (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
            <ul className="divide-y divide-mist overflow-hidden rounded-xl border border-mist bg-white">
              {enquiries.map((enquiry) => {
                const active = enquiry.id === selected?.id
                return (
                  <li key={enquiry.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(enquiry.id)}
                      className={`w-full px-4 py-4 text-left transition ${
                        active ? 'bg-mist/70' : 'hover:bg-mist/40'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-display text-base font-semibold text-navy">
                            {enquiry.full_name}
                          </p>
                          <p className="mt-1 text-sm text-muted">{enquiry.organisation}</p>
                        </div>
                        <span className="shrink-0 font-mono text-xs text-muted">
                          {enquiry.public_id}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-ink">{enquiry.category}</p>
                      <p className="mt-1 text-xs text-muted">
                        {formatWhen(enquiry.created_at)} · Asia/Calcutta
                      </p>
                    </button>
                  </li>
                )
              })}
            </ul>

            {selected ? (
              <article className="rounded-xl border border-mist bg-white p-5 md:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-navy">
                      {selected.full_name}
                    </h2>
                    <p className="mt-1 text-sm text-muted">{selected.public_id}</p>
                  </div>
                  <p className="text-sm text-muted">{formatWhen(selected.created_at)}</p>
                </div>

                <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                  <Field label="Email" value={selected.email} />
                  <Field label="Mobile" value={selected.mobile} />
                  <Field label="Organisation" value={selected.organisation} />
                  <Field label="Designation" value={selected.designation || '—'} />
                  <Field label="Location" value={`${selected.city}, ${selected.state}`} />
                  <Field label="Category" value={selected.category} />
                  <Field label="Offering" value={selected.offering || '—'} wide />
                  <Field label="Requirements" value={selected.requirements} wide pre />
                  <Field label="Source path" value={selected.source_path} mono />
                  <Field label="Consent" value={selected.consent ? 'Yes' : 'No'} />
                </dl>
              </article>
            ) : null}
          </div>
        ) : null}
      </div>
    </main>
  )
}

function Field({
  label,
  value,
  wide,
  pre,
  mono,
}: {
  label: string
  value: string
  wide?: boolean
  pre?: boolean
  mono?: boolean
}) {
  return (
    <div className={wide ? 'sm:col-span-2' : undefined}>
      <dt className="text-xs font-semibold tracking-wide text-muted uppercase">{label}</dt>
      <dd
        className={`mt-1 text-sm text-ink ${pre ? 'whitespace-pre-wrap leading-relaxed' : ''} ${
          mono ? 'font-mono' : ''
        }`}
      >
        {value}
      </dd>
    </div>
  )
}
