import { Link } from 'react-router-dom'
import { EnquiryForm } from '../components/EnquiryForm'
import { ButtonLink, PageHero, SectionHeading } from '../components/ui'
import { services } from '../data/services'

export function ServicesPage() {
  return (
    <>
      <PageHero
        title="Drone Services & Data Analytics"
        description="Surveying, mapping, inspection, agriculture, surveillance and GIS processing — project enquiries welcome nationwide."
        imageSrc="/images/vertical-services.jpg"
        actions={<ButtonLink to="/quote">Request a Quote</ButtonLink>}
      />

      <section className="py-16">
        <div className="container-ds">
          <SectionHeading eyebrow="Services" title="Mission-ready aerial programmes" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.id}
                to={`/solutions/services/${service.slug}`}
                className="border border-mist p-5 transition hover:border-electric/40"
              >
                <h3 className="font-display text-lg font-bold text-navy">{service.title}</h3>
                <p className="mt-2 text-sm text-muted">{service.summary}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-electric">View details →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist/40 py-16">
        <div className="container-ds max-w-3xl">
          <EnquiryForm
            defaultCategory="Drone Services & Data Analytics"
            title="Service project enquiry"
            submitLabel="Request a Quote"
          />
        </div>
      </section>
    </>
  )
}
