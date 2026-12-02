import { Link } from 'react-router-dom'
import { ButtonLink, SectionHeading, VisualPanel } from '../components/ui'
import { courses } from '../data/courses'
import { galleryItems, industries, whyChoose } from '../data/industries'
import { products } from '../data/products'
import { services } from '../data/services'
import { site } from '../data/site'
import { verticals } from '../data/verticals'

const productOfferingOrder = [
  'agricultural-drone',
  'survey-grade-drone',
  'surveillance-drone',
  'fpv-racing-drone',
  'warehouse-management-drone',
  'crowd-monitoring-multipurpose-drone',
]

export function HomePage() {
  const featuredCourses = courses.filter((c) => c.featured).slice(0, 5)
  const featuredDrones = productOfferingOrder
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is (typeof products)[number] => Boolean(p))
  const sportsProducts = products
    .filter((p) => ['Drone Soccer', 'Arenas & Infrastructure'].includes(p.category))
    .slice(0, 5)
  const coeVertical = verticals.find((v) => v.id === 'institutional')!

  return (
    <>
      <section className="relative min-h-[92svh] overflow-hidden text-white">
        <img
          src="/images/home-hero.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/92 via-navy/78 to-navy/40" />
        <div className="scanlines pointer-events-none absolute inset-0" />

        <div className="container-ds relative flex min-h-[92svh] flex-col justify-center py-20">
          <p className="animate-rise mb-4 font-display text-sm font-semibold tracking-[0.28em] text-cyan uppercase md:text-base">
            {site.name}
          </p>
          <h1 className="animate-rise-delay max-w-3xl text-4xl font-extrabold leading-[1.05] md:text-6xl lg:text-7xl">
            {site.heroHeadline}
          </h1>
          <p className="animate-rise-delay-2 mt-6 max-w-xl text-base text-white/75 md:text-lg">
            {site.heroSupport}
          </p>
          <div className="animate-rise-delay-2 mt-10 flex flex-wrap gap-3">
            <ButtonLink to="/quote">Get a Quote</ButtonLink>
            <ButtonLink to="/solutions/training" variant="ghost">
              Explore Our Solutions
            </ButtonLink>
          </div>
          <p className="mt-10 text-xs tracking-wide text-white/45">{site.coverage}</p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container-ds">
          <SectionHeading
            eyebrow="Five core verticals"
            title="360° drone capability under one brand"
            description="Academic training, CoE & drone labs, drone soccer arenas, product platforms and aerial services — in that order of focus."
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
            {verticals.map((vertical) => (
              <Link
                key={vertical.id}
                to={vertical.href}
                className="group flex flex-col border-t-2 bg-mist/40 p-5 transition hover:-translate-y-1 hover:bg-mist"
                style={{ borderColor: vertical.accent }}
              >
                <VisualPanel
                  label={vertical.shortTitle}
                  tone={vertical.accent}
                  imageSrc={vertical.image}
                  className="mb-4 min-h-36"
                />
                <h3 className="font-display text-lg font-bold text-navy group-hover:text-electric">
                  {vertical.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{vertical.summary}</p>
                <span className="mt-4 text-sm font-semibold text-electric">Explore more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 text-white md:py-20">
        <div className="container-ds grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              light
              eyebrow="About"
              title="DroneShiksha Technologies"
              description="An end-to-end drone technology company delivering academic training, CoE & lab setup, drone soccer arenas, product platforms and aerial services across India."
            />
            <ul className="space-y-3 text-sm text-white/75">
              <li><strong className="text-cyan">Vision:</strong> Make intelligent aerial capability accessible across education, institutions, industry and public programmes.</li>
              <li><strong className="text-cyan">Mission:</strong> Train talent, build campus capability, equip arenas, deliver platforms and execute missions.</li>
            </ul>
            <ButtonLink to="/about" variant="secondary" className="mt-8">
              Learn more
            </ButtonLink>
          </div>
          <VisualPanel
            label="End-to-end aerial technology"
            tone="#007BFF"
            imageSrc="/images/vertical-services.jpg"
            className="min-h-72"
          />
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container-ds">
          <SectionHeading
            eyebrow="1 · Academic training"
            title="DGCA, skill enhancement and workshops"
            description="DGCA Training for Small & Medium class, non-DGCA skill programmes (Building & MRO, cinematography, agriculture, survey/GIS, FPV) and drone workshops."
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {featuredCourses.map((course) => (
              <Link
                key={course.id}
                to={`/solutions/training/${course.slug}`}
                className="border border-mist p-5 transition hover:border-electric/40 hover:shadow-md"
              >
                <h3 className="font-display text-lg font-bold text-navy">{course.title}</h3>
                <p className="mt-2 text-sm text-muted">{course.summary}</p>
                <p className="mt-4 text-xs font-semibold tracking-wide text-electric uppercase">
                  {course.duration}
                </p>
              </Link>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to="/batches">Upcoming training batches</ButtonLink>
            <ButtonLink to="/contact" variant="secondary" className="!border-electric/30 !text-electric">
              Enquire now
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="bg-mist/50 py-16 md:py-20">
        <div className="container-ds grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="2 · CoE & drone labs"
              title={coeVertical.title}
              description={coeVertical.description}
            />
            <ul className="space-y-2 text-sm text-muted">
              {coeVertical.offerings.slice(0, 5).map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
            <ButtonLink to="/solutions/institutional" className="mt-8">
              Explore CoE & lab setup
            </ButtonLink>
          </div>
          <VisualPanel
            label={coeVertical.shortTitle}
            tone={coeVertical.accent}
            imageSrc={coeVertical.image}
            className="min-h-72"
          />
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container-ds">
          <SectionHeading
            eyebrow="3 · Drone soccer arena"
            title="Compete, train and commission arenas"
            description="Drone soccer arenas, balls, kits and turnkey experiential programmes for campuses and sports venues."
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {sportsProducts.map((product) => (
              <Link key={product.id} to={`/shop/${product.slug}`} className="border border-mist p-4 hover:border-cyan">
                <h3 className="font-display font-bold text-navy">{product.name}</h3>
                <p className="mt-2 text-sm text-muted">{product.priceLabel}</p>
              </Link>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to="/solutions/sports">Explore drone soccer</ButtonLink>
            <ButtonLink to="/quote" variant="secondary" className="!border-electric/30 !text-electric">
              Request arena setup
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="bg-mist/50 py-16 md:py-20">
        <div className="container-ds">
          <SectionHeading
            eyebrow="4 · Product offerings"
            title="Platforms for every mission type"
            description="Agricultural, survey (RGB, thermal, LiDAR, multispectral), surveillance, FPV, warehouse management, and crowd monitoring & multipurpose drones."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredDrones.map((product) => (
              <Link
                key={product.id}
                to={`/shop/${product.slug}`}
                className="overflow-hidden bg-white transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <VisualPanel label={product.name} tone={product.imageTone} className="rounded-none" />
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-navy">{product.name}</h3>
                  <p className="mt-2 text-sm text-muted">{product.summary}</p>
                </div>
              </Link>
            ))}
          </div>
          <ButtonLink to="/solutions/manufacturing" className="mt-8">
            Explore products
          </ButtonLink>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container-ds">
          <SectionHeading
            eyebrow="5 · Services"
            title="Survey, processing, spraying and inspection"
            description="Mining, infrastructure, railway, roads and agricultural surveys; data processing & reports; agricultural spraying; tower-line and solar inspection."
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <Link
                key={service.id}
                to={`/solutions/services/${service.slug}`}
                className="border border-mist p-5 transition hover:border-electric/40"
              >
                <h3 className="font-display text-lg font-bold text-navy">{service.title}</h3>
                <p className="mt-2 text-sm text-muted">{service.summary}</p>
              </Link>
            ))}
          </div>
          <ButtonLink to="/solutions/services" className="mt-8">
            Explore services
          </ButtonLink>
        </div>
      </section>

      <section className="bg-navy py-16 text-white md:py-20">
        <div className="container-ds">
          <SectionHeading
            light
            eyebrow="Industries"
            title="Solutions mapped to the sectors we serve"
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry) => (
              <Link
                key={industry.slug}
                to="/industries"
                className="border border-white/10 px-4 py-4 text-sm text-white/80 transition hover:border-cyan/40 hover:text-cyan"
              >
                {industry.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container-ds">
          <SectionHeading eyebrow="Why DroneShiksha" title="Built for credible, commercial outcomes" />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map((item) => (
              <div key={item.title} className="border-l-2 border-electric pl-4">
                <h3 className="font-display font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist/40 py-16 md:py-20">
        <div className="container-ds">
          <SectionHeading
            eyebrow="Gallery"
            title="Projects & demonstrations"
            description="Placeholder frames until verified company photography and project media are published."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {galleryItems.map((item) => (
              <VisualPanel key={item.title} label={item.title} />
            ))}
          </div>
          <ButtonLink
            to="/gallery"
            className="mt-8 !border-electric/30 !text-electric"
            variant="secondary"
          >
            View gallery
          </ButtonLink>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container-ds grid gap-8 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Partners"
              title="Clients & academic partners"
              description="Verified client logos, institutional partners and collaborations will appear here once authorised for publication."
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="Testimonials"
              title="Voices from the field"
              description="Genuine student, institutional, corporate and product feedback will be published only with authorisation."
            />
          </div>
        </div>
      </section>

      <section className="grid-atmosphere relative overflow-hidden py-16 text-white md:py-20">
        <div className="scanlines pointer-events-none absolute inset-0" />
        <div className="container-ds relative text-center">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Let’s Build the Future of Drone Technology Together
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink to="/quote">Get a Quote</ButtonLink>
            <ButtonLink to="/contact" variant="ghost">
              Discuss Your Requirements
            </ButtonLink>
            <ButtonLink to="/contact" variant="secondary">
              Contact Us
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
