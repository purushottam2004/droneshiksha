import { Link } from 'react-router-dom'
import { EnquiryForm } from '../components/EnquiryForm'
import { ButtonLink, PageHero, SectionHeading } from '../components/ui'
import { courses } from '../data/courses'
import { batches } from '../data/industries'

export function TrainingPage() {
  return (
    <>
      <PageHero
        title="Drone Training & Education"
        description="DGCA RPC pathways, specialised industry courses, GIS processing and school STEM workshops — designed for admissions and institutional programmes."
        imageSrc="/images/vertical-training.jpg"
        actions={
          <>
            <ButtonLink to="/batches">Register interest</ButtonLink>
            <ButtonLink to="/contact" variant="ghost">
              Enquire now
            </ButtonLink>
          </>
        }
      />

      <section className="py-16">
        <div className="container-ds">
          <SectionHeading
            eyebrow="Courses"
            title="Programmes that build operational drone talent"
          />
          <div className="grid gap-4 md:grid-cols-2">
            {courses.map((course) => (
              <Link
                key={course.id}
                to={`/solutions/training/${course.slug}`}
                className="border border-mist p-5 transition hover:border-electric/40"
              >
                <h3 className="font-display text-xl font-bold text-navy">{course.title}</h3>
                <p className="mt-2 text-sm text-muted">{course.summary}</p>
                <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold tracking-wide text-electric uppercase">
                  <span>{course.duration}</span>
                  <span>{course.fees}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist/40 py-16">
        <div className="container-ds">
          <SectionHeading eyebrow="Batches" title="Upcoming training windows" />
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-mist text-xs tracking-wide text-muted uppercase">
                <tr>
                  <th className="py-3 pr-4">Course</th>
                  <th className="py-3 pr-4">Location</th>
                  <th className="py-3 pr-4">Schedule</th>
                  <th className="py-3">Seats</th>
                </tr>
              </thead>
              <tbody>
                {batches.map((batch) => (
                  <tr key={batch.id} className="border-b border-mist/80">
                    <td className="py-3 pr-4 font-medium text-navy">{batch.course}</td>
                    <td className="py-3 pr-4 text-muted">{batch.location}</td>
                    <td className="py-3 pr-4 text-muted">{batch.schedule}</td>
                    <td className="py-3 text-muted">{batch.seats}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-ds max-w-3xl">
          <EnquiryForm
            defaultCategory="Drone Training & Education"
            title="Training admission enquiry"
            submitLabel="Enquire now"
          />
        </div>
      </section>
    </>
  )
}
