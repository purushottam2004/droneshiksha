import { Link } from 'react-router-dom'
import { EnquiryForm } from '../components/EnquiryForm'
import { ButtonLink, PageHero, SectionHeading } from '../components/ui'
import { courseGroupLabels, courses, type CourseGroup } from '../data/courses'
import { batches } from '../data/industries'

const groupOrder: CourseGroup[] = ['dgca', 'non-dgca', 'workshops']

export function TrainingPage() {
  return (
    <>
      <PageHero
        title="Academic Training"
        description="DGCA RPC Training for Small & Medium class, non-DGCA skill-enhancement programmes, FPV training and hands-on drone workshops."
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
        <div className="container-ds space-y-14">
          {groupOrder.map((group) => {
            const groupCourses = courses.filter((course) => course.group === group)
            return (
              <div key={group}>
                <SectionHeading
                  eyebrow={group === 'dgca' ? 'Certification' : group === 'non-dgca' ? 'Skill enhancement' : 'Workshops'}
                  title={courseGroupLabels[group]}
                  description={
                    group === 'non-dgca'
                      ? 'Drone Building & MRO (Basic & Advance), Aerial Cinematography, Drones in Agriculture, Survey / GIS & Data Processing, and FPV Training.'
                      : undefined
                  }
                />
                <div className={`grid gap-4 ${group === 'dgca' ? 'md:grid-cols-1' : 'md:grid-cols-2'}`}>
                  {groupCourses.map((course) => (
                    <Link
                      key={course.id}
                      to={`/solutions/training/${course.slug}`}
                      className="border border-mist transition hover:border-electric/40"
                    >
                      {course.image ? (
                        <img
                          src={course.image}
                          alt={`${course.title} — classroom, simulation and practical drone flying`}
                          className="w-full object-cover"
                        />
                      ) : null}
                      <div className="p-5">
                        <h3 className="font-display text-xl font-bold text-navy">{course.title}</h3>
                        <p className="mt-2 text-sm text-muted">{course.summary}</p>
                        <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold tracking-wide text-electric uppercase">
                          <span>{course.duration}</span>
                          <span>{course.fees}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )
          })}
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
            defaultCategory="Academic Training"
            title="Training admission enquiry"
            submitLabel="Enquire now"
          />
        </div>
      </section>
    </>
  )
}
