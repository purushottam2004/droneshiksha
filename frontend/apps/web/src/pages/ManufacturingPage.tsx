import { Link } from 'react-router-dom'
import { EnquiryForm } from '../components/EnquiryForm'
import { ButtonLink, PageHero, SectionHeading, VisualPanel } from '../components/ui'
import { aiCapabilities } from '../data/industries'
import { getProductOfferings, products } from '../data/products'
import { verticals } from '../data/verticals'

export function ManufacturingPage() {
  const vertical = verticals.find((v) => v.id === 'manufacturing')!
  const offerings = getProductOfferings()
  const otherCatalogue = products.filter(
    (p) =>
      (p.category === 'Industrial Platforms' || p.slug.includes('custom')) &&
      !offerings.some((o) => o.id === p.id),
  )

  return (
    <>
      <PageHero
        title="Our Product Offerings"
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
          <SectionHeading
            eyebrow="Core platforms"
            title="Agricultural, survey, surveillance, warehouse, crowd & FPV"
            description="Catalogue cards for each product line — request a quote for configurations and payloads."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {offerings.map((product) => (
              <Link
                key={product.id}
                to={`/shop/${product.slug}`}
                className="overflow-hidden border border-mist bg-white transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <VisualPanel
                  label={product.name}
                  tone={product.imageTone}
                  imageSrc={product.image}
                  hideCaption
                  className="aspect-square rounded-none min-h-0"
                />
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

      {otherCatalogue.length > 0 ? (
        <section className="py-16">
          <div className="container-ds">
            <SectionHeading eyebrow="Also available" title="Custom and specialised platforms" />
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {otherCatalogue.map((product) => (
                <Link key={product.id} to={`/shop/${product.slug}`} className="overflow-hidden border border-mist">
                  <VisualPanel
                    label={product.name}
                    tone={product.imageTone}
                    imageSrc={product.image}
                    hideCaption={Boolean(product.image)}
                    className="rounded-none"
                  />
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
      ) : null}

      <section className="bg-mist/40 py-16">
        <div className="container-ds max-w-3xl">
          <EnquiryForm
            defaultCategory="Our Product Offerings"
            title="Product / platform enquiry"
            submitLabel="Discuss your requirements"
          />
        </div>
      </section>
    </>
  )
}
