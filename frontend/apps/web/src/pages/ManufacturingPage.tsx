import { Link } from 'react-router-dom'
import { EnquiryForm } from '../components/EnquiryForm'
import { ButtonLink, PageHero, SectionHeading, VisualPanel } from '../components/ui'
import { aiCapabilities } from '../data/industries'
import { products } from '../data/products'
import { verticals } from '../data/verticals'

export function ManufacturingPage() {
  const vertical = verticals.find((v) => v.id === 'manufacturing')!
  const catalogue = products.filter((p) => p.category === 'Industrial Platforms' || p.slug.includes('fpv') || p.slug.includes('custom'))

  return (
    <>
      <PageHero
        title="Drone Manufacturing & AI Solutions"
        description={vertical.description}
        imageSrc={vertical.image}
        actions={
          <>
            <ButtonLink to="/quote">Discuss your requirements</ButtonLink>
            <ButtonLink to="/shop" variant="ghost">
              View catalogue
            </ButtonLink>
          </>
        }
      />

      <section className="py-16">
        <div className="container-ds">
          <SectionHeading eyebrow="Categories" title="Platforms across mission types" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {vertical.offerings.map((item) => (
              <div key={item} className="border border-mist px-4 py-4 text-sm font-medium text-navy">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 text-white">
        <div className="container-ds">
          <SectionHeading
            light
            eyebrow="AI integration"
            title="Intelligent capabilities on request"
            description="AI-enabled solutions are offered based on customer requirements and technical feasibility."
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {aiCapabilities.map((item) => (
              <p key={item} className="border border-white/10 px-4 py-3 text-sm text-white/75">
                {item}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-ds">
          <SectionHeading eyebrow="Featured platforms" title="Explore manufacturing catalogue entries" />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {catalogue.map((product) => (
              <Link key={product.id} to={`/shop/${product.slug}`} className="overflow-hidden border border-mist">
                <VisualPanel label={product.name} tone={product.imageTone} className="rounded-none" />
                <div className="p-4">
                  <h3 className="font-display font-bold text-navy">{product.name}</h3>
                  <p className="mt-2 text-sm text-muted">{product.summary}</p>
                  <p className="mt-3 text-sm font-semibold text-electric">{product.priceLabel}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist/40 py-16">
        <div className="container-ds max-w-3xl">
          <EnquiryForm
            defaultCategory="Drone Manufacturing & AI Solutions"
            title="Custom manufacturing / AI enquiry"
            submitLabel="Discuss your requirements"
          />
        </div>
      </section>
    </>
  )
}
