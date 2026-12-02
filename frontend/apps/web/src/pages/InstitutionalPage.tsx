import { Link } from 'react-router-dom'
import { EnquiryForm } from '../components/EnquiryForm'
import { ButtonLink, PageHero, SectionHeading } from '../components/ui'
import { institutionalSolutions } from '../data/institutional'

export function InstitutionalPage() {
  return (
    <>
      <PageHero
        title="Institutional Solutions & Centre of Excellence"
        description="Drone labs, CoEs, STEM education, academic collaborations and proposal-led campus programmes."
        imageSrc="/images/vertical-institutional.jpg"
        actions={<ButtonLink to="/quote">Request a Proposal</ButtonLink>}
      />
      <section className="py-16">
        <div className="container-ds">
          <SectionHeading eyebrow="Solutions" title="Build lasting drone capability on campus" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {institutionalSolutions.map((item) => (
              <Link
                key={item.id}
                to={`/solutions/institutional/${item.slug}`}
                className="border border-mist p-5 hover:border-electric/40"
              >
                <h3 className="font-display text-lg font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-mist/40 py-16">
        <div className="container-ds max-w-3xl">
          <EnquiryForm
            defaultCategory="Institutional Solutions & CoE"
            title="Institutional partnership enquiry"
            submitLabel="Request a Proposal"
          />
        </div>
      </section>
    </>
  )
}
