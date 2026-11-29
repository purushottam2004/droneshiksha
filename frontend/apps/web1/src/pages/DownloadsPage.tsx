import { EnquiryForm } from '../components/EnquiryForm'
import { PageHero, SectionHeading } from '../components/ui'
import { downloads } from '../data/industries'

export function DownloadsPage() {
  return (
    <>
      <PageHero
        title="Downloads"
        description="Company profile, course brochures, product catalogues and datasheets. Files will be attached here as marketing assets are finalised."
      />
      <section className="py-16">
        <div className="container-ds">
          <SectionHeading eyebrow="Resources" title="Marketing & technical materials" />
          <div className="grid gap-4 md:grid-cols-2">
            {downloads.map((item) => (
              <article key={item.title} className="border border-mist p-5">
                <h3 className="font-display text-lg font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.description}</p>
                <p className="mt-4 text-xs font-semibold tracking-wide text-electric uppercase">
                  {item.status}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-mist/40 py-16">
        <div className="container-ds max-w-3xl">
          <EnquiryForm
            title="Request marketing materials"
            submitLabel="Download brochure / request files"
            defaultCategory="Other"
            defaultOffering="Marketing materials request"
          />
        </div>
      </section>
    </>
  )
}
