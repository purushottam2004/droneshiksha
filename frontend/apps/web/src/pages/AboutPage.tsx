import { ButtonLink, PageHero, SectionHeading, VisualPanel } from '../components/ui'
import { audiences, whyChoose } from '../data/industries'
import { site } from '../data/site'
import { verticals } from '../data/verticals'

export function AboutPage() {
  return (
    <>
      <PageHero
        title="About DroneShiksha Technologies"
        description="A comprehensive drone technology company — not only a training institute or product retailer — delivering 360° intelligent aerial solutions across India."
        imageSrc="/images/home-hero.jpg"
        actions={<ButtonLink to="/quote">Get a Quote</ButtonLink>}
      />

      <section className="py-16 md:py-20">
        <div className="container-ds grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Company overview"
              title="End-to-end aerial capability"
              description={`${site.name} operates across five verticals: training & education; manufacturing, AI & customised solutions; services & data analytics; institutional solutions & CoE; and drone sports & experiential learning.`}
            />
            <p className="text-muted leading-relaxed">
              Initial operations are centred in Maharashtra with Pan-India coverage. Leadership profiles,
              registration details and certifications will be published once business inputs are confirmed.
            </p>
          </div>
          <VisualPanel
            label="Aerospace technology brand"
            imageSrc="/images/vertical-manufacturing.jpg"
            className="min-h-72"
          />
        </div>
      </section>

      <section className="bg-mist/40 py-16">
        <div className="container-ds grid gap-8 md:grid-cols-2">
          <div className="bg-white p-6">
            <h3 className="font-display text-2xl font-bold text-navy">Vision</h3>
            <p className="mt-3 text-muted leading-relaxed">
              Empower institutions, industries and individuals with trustworthy, intelligent aerial
              technology that advances education, productivity and public capability across India.
            </p>
          </div>
          <div className="bg-white p-6">
            <h3 className="font-display text-2xl font-bold text-navy">Mission</h3>
            <p className="mt-3 text-muted leading-relaxed">
              Deliver commercially focused 360° drone solutions — train skilled talent, manufacture and
              customise platforms, execute aerial services, build institutional excellence and grow drone sports.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-ds">
          <SectionHeading eyebrow="Expertise" title="Five verticals. One accountable partner." />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {verticals.map((v) => (
              <div key={v.id} className="border border-mist p-5">
                <h3 className="font-display text-lg font-bold text-navy">{v.title}</h3>
                <p className="mt-2 text-sm text-muted">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 text-white">
        <div className="container-ds">
          <SectionHeading light eyebrow="Who we serve" title="Built for learners, institutions and industry" />
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((item) => (
              <p key={item} className="border border-white/10 px-3 py-3 text-sm text-white/75">
                {item}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-ds">
          <SectionHeading eyebrow="Why choose us" title="Credibility through capability" />
          <div className="grid gap-5 md:grid-cols-2">
            {whyChoose.map((item) => (
              <div key={item.title} className="border-l-2 border-cyan pl-4">
                <h3 className="font-display font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
