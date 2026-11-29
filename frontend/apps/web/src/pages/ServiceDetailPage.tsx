import { Navigate, useParams } from 'react-router-dom'
import { EnquiryForm } from '../components/EnquiryForm'
import { ButtonLink, PageHero, VisualPanel } from '../components/ui'
import { getService } from '../data/services'

export function ServiceDetailPage() {
  const { slug } = useParams()
  const service = slug ? getService(slug) : undefined
  if (!service) return <Navigate to="/solutions/services" replace />

  return (
    <>
      <PageHero
        title={service.title}
        description={service.summary}
        actions={<ButtonLink to="/quote">Request a Quote</ButtonLink>}
      />
      <section className="py-16">
        <div className="container-ds grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-8">
            <VisualPanel label={service.title} className="min-h-56" />
            <Section title="Service overview" items={[service.overview]} />
            <Section title="Industry applications" items={service.industries} />
            <Section title="Scope of services" items={service.scope} />
            <Section title="Expected deliverables" items={service.deliverables} />
            <Section title="Benefits" items={service.benefits} />
            <p className="text-sm text-muted">
              Project photographs will be published here once verified company media is available.
            </p>
          </div>
          <EnquiryForm
            defaultCategory="Drone Services & Data Analytics"
            defaultOffering={service.title}
            title="Request a quote for this service"
            submitLabel="Request a Quote"
          />
        </div>
      </section>
    </>
  )
}

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-navy">{title}</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
