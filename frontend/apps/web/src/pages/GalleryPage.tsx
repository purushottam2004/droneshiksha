import { PageHero, SectionHeading, VisualPanel } from '../components/ui'
import { galleryItems } from '../data/industries'

export function GalleryPage() {
  return (
    <>
      <PageHero
        title="Gallery & Projects"
        description="Product photography, demonstrations, training, events and completed projects. Placeholder panels are shown until verified company media is supplied."
      />
      <section className="py-16">
        <div className="container-ds">
          <SectionHeading
            eyebrow="Showcase"
            title="Capabilities in visual form"
            description="Stock-style placeholders only — not presented as completed DroneShiksha projects."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item) => (
              <div key={item.title}>
                <VisualPanel label={item.title} className="min-h-52" />
                <p className="mt-2 text-xs text-muted">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
