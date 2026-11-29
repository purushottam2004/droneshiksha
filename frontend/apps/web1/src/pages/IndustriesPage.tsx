import { ButtonLink, PageHero, SectionHeading } from '../components/ui'
import { industries } from '../data/industries'

export function IndustriesPage() {
  return (
    <>
      <PageHero
        title="Industries We Serve"
        description="Industry-specific drone applications spanning education, agriculture, infrastructure, mining, logistics, security, sports and the public sector."
        actions={<ButtonLink to="/quote">Get a Quote</ButtonLink>}
      />
      <section className="py-16">
        <div className="container-ds">
          <SectionHeading
            eyebrow="Sectors"
            title="Mapped solutions for real operational contexts"
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <article key={industry.slug} className="border border-mist p-5">
                <h3 className="font-display text-xl font-bold text-navy">{industry.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{industry.summary}</p>
                <ButtonLink to="/contact" className="mt-5 !px-4 !py-2 text-xs">
                  Discuss requirements
                </ButtonLink>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
