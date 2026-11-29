import { EnquiryForm } from '../components/EnquiryForm'
import { ButtonLink, PageHero, SectionHeading } from '../components/ui'
import { batches } from '../data/industries'

export function BatchesPage() {
  return (
    <>
      <PageHero
        title="Upcoming Training Batches"
        description="Course schedules and locations for admissions. Exact dates will be published as batches are confirmed — register your interest now."
        actions={<ButtonLink to="/solutions/training">View all courses</ButtonLink>}
      />
      <section className="py-16">
        <div className="container-ds">
          <SectionHeading eyebrow="Schedule" title="Open for interest registration" />
          <div className="grid gap-4 md:grid-cols-2">
            {batches.map((batch) => (
              <article key={batch.id} className="border border-mist p-5">
                <h3 className="font-display text-lg font-bold text-navy">{batch.course}</h3>
                <p className="mt-3 text-sm text-muted">{batch.location}</p>
                <p className="mt-1 text-sm text-muted">{batch.schedule}</p>
                <p className="mt-3 text-xs font-semibold tracking-wide text-electric uppercase">
                  {batch.seats}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-mist/40 py-16">
        <div className="container-ds max-w-3xl">
          <EnquiryForm
            defaultCategory="Drone Training & Education"
            title="Register interest for a batch"
            submitLabel="Register interest"
          />
        </div>
      </section>
    </>
  )
}
