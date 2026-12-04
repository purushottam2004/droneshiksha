import { Link } from 'react-router-dom'
import { EnquiryForm } from '../components/EnquiryForm'
import { ButtonLink, PageHero, SectionHeading } from '../components/ui'
import { courseGroupLabels, courses, type CourseGroup } from '../data/courses'
import { batches } from '../data/industries'

const groupOrder: CourseGroup[] = ['dgca', 'non-dgca', 'workshops']
const dgcaCourse = courses.find((course) => course.id === 'dgca-small-medium')

export function TrainingPage() {
  return (
    <>
      <PageHero
        title="Academic Training"
        description="DGCA Training for Small & Medium class, non-DGCA skill-enhancement programmes, FPV training and hands-on drone workshops."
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
                    group === 'dgca'
                      ? 'DGCA Training is delivered as a three-part pathway: classroom training, simulation training, and practical drone flying.'
                      : group === 'non-dgca'
                        ? 'Drone Building & MRO (Basic & Advance), Aerial Cinematography, Drones in Agriculture, Survey / GIS & Data Processing, and FPV Training.'
                        : undefined
                  }
                />
                {group === 'dgca' && dgcaCourse?.image ? (
                  <figure className="mb-8 overflow-hidden border border-mist">
                    <img
                      src={dgcaCourse.image}
                      alt="DGCA Training three-part pathway: classroom training, simulation training, and practical drone flying"
                      className="w-full object-cover"
                    />
                    {dgcaCourse.pathway ? (
                      <figcaption className="grid gap-4 border-t border-mist bg-mist/30 p-5 md:grid-cols-3">
                        {dgcaCourse.pathway.map((part, index) => (
                          <div key={part.title}>
                            <p className="text-xs font-semibold tracking-[0.18em] text-electric uppercase">
                              Part {String(index + 1).padStart(2, '0')}
                            </p>
                            <h3 className="mt-2 font-display text-lg font-bold text-navy">{part.title}</h3>
                            <p className="mt-1 text-sm text-muted">{part.description}</p>
                          </div>
                        ))}
                      </figcaption>
                    ) : null}
                  </figure>
                ) : null}
                <div className="grid gap-4 md:grid-cols-2">
                  {groupCourses.map((course) => (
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
