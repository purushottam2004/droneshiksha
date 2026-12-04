import { Link, Navigate, useParams } from 'react-router-dom'
import { EnquiryForm } from '../components/EnquiryForm'
import { ButtonLink, PageHero } from '../components/ui'
import { courseSlugRedirects, getCourse } from '../data/courses'
import { batches } from '../data/industries'

export function CourseDetailPage() {
  const { slug } = useParams()
  if (slug && courseSlugRedirects[slug]) {
    return <Navigate to={`/solutions/training/${courseSlugRedirects[slug]}`} replace />
  }
  const course = slug ? getCourse(slug) : undefined
  if (!course) return <Navigate to="/solutions/training" replace />

  const relatedBatches = batches.filter((b) => b.course.includes(course.title.split('(')[0].trim()) || course.title.includes(b.course.split('(')[0].trim()))

  return (
    <>
      <PageHero
        title={course.title}
        description={course.summary}
        imageSrc={course.image}
        actions={
          <>
            <ButtonLink to="/contact">Enquire now</ButtonLink>
            <ButtonLink to="/downloads" variant="ghost">
              Download brochure
            </ButtonLink>
          </>
        }
      />

      <section className="py-16">
        <div className="container-ds grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-8">
            <Block title="Course overview" body={course.overview} />
            {course.pathway && course.pathwayImage ? (
              <div>
                <h2 className="font-display text-2xl font-bold text-navy">How this course is delivered</h2>
                <p className="mt-3 text-muted">
                  This Small & Medium class RPC programme includes classroom training, simulation training and
                  practical drone flying.
                </p>
                <figure className="mt-5 overflow-hidden border border-mist">
                  <img
                    src={course.pathwayImage}
                    alt={`${course.title} — classroom, simulation and practical drone flying`}
                    className="w-full object-cover"
                  />
                  <figcaption className="grid gap-4 border-t border-mist bg-mist/30 p-5 md:grid-cols-3">
                    {course.pathway.map((part, index) => (
                      <div key={part.title}>
                        <p className="text-xs font-semibold tracking-[0.18em] text-electric uppercase">
                          Part {String(index + 1).padStart(2, '0')}
                        </p>
                        <h3 className="mt-2 font-display text-lg font-bold text-navy">{part.title}</h3>
                        <p className="mt-1 text-sm text-muted">{part.description}</p>
                      </div>
                    ))}
                  </figcaption>
                </figure>
              </div>
            ) : null}
            {course.image && !course.pathwayImage ? (
              <figure className="overflow-hidden border border-mist">
                <img
                  src={course.image}
                  alt={`${course.title} training at DroneShiksha`}
                  className="w-full object-cover"
                />
              </figure>
            ) : null}
            <Block title="Eligibility" body={course.eligibility} />
            <Block title="Duration" body={course.duration} />
            <Block title="Fees" body={course.fees} />
            <div>
              <h2 className="font-display text-2xl font-bold text-navy">Curriculum</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
                {course.curriculum.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-navy">Learning outcomes</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
                {course.outcomes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <Block title="Certification" body={course.certification} />
            <div>
              <h2 className="font-display text-2xl font-bold text-navy">Upcoming batches</h2>
              {relatedBatches.length ? (
                <ul className="mt-3 space-y-2 text-sm text-muted">
                  {relatedBatches.map((b) => (
                    <li key={b.id}>
                      {b.schedule} · {b.location} · {b.seats}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-muted">
                  Dates to be announced.{' '}
                  <Link to="/batches" className="text-electric underline">
                    Register interest
                  </Link>
                </p>
              )}
            </div>
          </div>
          <EnquiryForm
            defaultCategory="Academic Training"
            defaultOffering={course.title}
            title="Enquire about this course"
            submitLabel="Enquire now"
          />
        </div>
      </section>
    </>
  )
}

function Block({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-navy">{title}</h2>
      <p className="mt-3 leading-relaxed text-muted">{body}</p>
    </div>
  )
}
