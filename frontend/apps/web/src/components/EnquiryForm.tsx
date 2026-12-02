import { useState, type FormEvent } from 'react'
import { useLocation } from 'react-router-dom'
import { enquiryCategories } from '../data/site'
import { createEnquiry } from '../lib/enquiryApi'
import { Button } from './ui'

type Props = {
  defaultCategory?: string
  defaultOffering?: string
  title?: string
  submitLabel?: string
}

const fieldClass =
  'w-full rounded-md border border-mist bg-white px-3 py-2.5 text-sm text-ink outline-none ring-electric/30 focus:ring-2'

export function EnquiryForm({
  defaultCategory = '',
  defaultOffering = '',
  title = 'Business enquiry',
  submitLabel = 'Submit enquiry',
}: Props) {
  const location = useLocation()
  const [submittedId, setSubmittedId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    const form = event.currentTarget
    const formData = new FormData(form)
    const consent = formData.get('consent') === 'on'
    if (!consent) {
      setError('Please consent to be contacted.')
      return
    }

    setSubmitting(true)
    try {
      const record = await createEnquiry({
        full_name: String(formData.get('fullName') ?? '').trim(),
        mobile: String(formData.get('mobile') ?? '').trim(),
        email: String(formData.get('email') ?? '').trim(),
        organisation: String(formData.get('organisation') ?? '').trim(),
        designation: String(formData.get('designation') ?? '').trim() || undefined,
        city: String(formData.get('city') ?? '').trim(),
        state: String(formData.get('state') ?? '').trim(),
        category: String(formData.get('category') ?? '').trim(),
        offering: String(formData.get('offering') ?? '').trim(),
        requirements: String(formData.get('requirements') ?? '').trim(),
        consent,
        source_path: location.pathname,
      })

      setSubmittedId(record.public_id)
      form.reset()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not submit enquiry')
    } finally {
      setSubmitting(false)
    }
  }

  if (submittedId) {
    return (
      <div className="rounded-xl border border-electric/20 bg-mist/60 p-6">
        <p className="font-display text-xl font-bold text-navy">Thank you — enquiry received</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Your enquiry <span className="font-semibold text-ink">{submittedId}</span> has been recorded.
          Our team will follow up using the contact details you provided. A copy can also be routed to
          the official business email once that address is confirmed.
        </p>
        <Button className="mt-5" type="button" onClick={() => setSubmittedId(null)}>
          Submit another enquiry
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="rounded-xl border border-mist bg-white p-5 shadow-sm md:p-6">
      <h3 className="font-display text-xl font-bold text-navy">{title}</h3>
      <p className="mt-2 text-sm text-muted">
        Fields marked for follow-up. We acknowledge every submission on-screen immediately.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-ink">Full name *</span>
          <input className={fieldClass} name="fullName" required />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-ink">Mobile number *</span>
          <input className={fieldClass} name="mobile" required inputMode="tel" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-ink">Email address *</span>
          <input className={fieldClass} name="email" type="email" required />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-ink">Company / institution *</span>
          <input className={fieldClass} name="organisation" required />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-ink">Designation (optional)</span>
          <input className={fieldClass} name="designation" />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-ink">City *</span>
          <input className={fieldClass} name="city" required />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-ink">State *</span>
          <input className={fieldClass} name="state" required />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-ink">Interested business vertical *</span>
          <select className={fieldClass} name="category" required defaultValue={defaultCategory}>
            <option value="" disabled>
              Select category
            </option>
            {enquiryCategories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm md:col-span-2">
          <span className="mb-1.5 block font-medium text-ink">Specific product / course / service</span>
          <input className={fieldClass} name="offering" defaultValue={defaultOffering} />
        </label>
        <label className="block text-sm md:col-span-2">
          <span className="mb-1.5 block font-medium text-ink">Description of requirements *</span>
          <textarea className={`${fieldClass} min-h-28`} name="requirements" required />
        </label>
      </div>

      <label className="mt-4 flex items-start gap-2 text-sm text-muted">
        <input type="checkbox" name="consent" className="mt-1" />
        <span>I consent to be contacted by DroneShiksha Technologies regarding this enquiry.</span>
      </label>

      {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}

      <Button type="submit" className="mt-5" disabled={submitting}>
        {submitting ? 'Submitting…' : submitLabel}
      </Button>
    </form>
  )
}
