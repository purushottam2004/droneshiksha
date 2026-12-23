import { Link } from 'react-router-dom'
import { EnquiryForm } from '../components/EnquiryForm'
import { ButtonLink, PageHero, SectionHeading, VisualPanel } from '../components/ui'
import { products } from '../data/products'

const soccerProducts = products.filter((p) =>
  ['Drone Soccer', 'Arenas & Infrastructure', 'FPV & Racing', 'Accessories & Spares'].includes(p.category),
)

export function SportsPage() {
  return (
    <>
      <PageHero
        title="Drone Soccer Arena"
        description="Arena installation, drone soccer balls and kits, toy drones, training, tournaments and turnkey experiential programmes for campuses and sports venues."
        imageSrc="/images/vertical-sports.jpg"
        actions={
          <>
            <ButtonLink to="/shop">Shop now</ButtonLink>
            <ButtonLink to="/quote" variant="ghost">
              Request arena setup
            </ButtonLink>
          </>
        }
      />

      <section className="py-16">
        <div className="container-ds grid gap-8 lg:grid-cols-3">
          <div className="border border-mist p-6 lg:col-span-1">
            <h2 className="font-display text-2xl font-bold text-navy">Drone Soccer</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>Ball sales & team kits</li>
              <li>Toy drones for practice and events</li>
              <li>Custom arena packages</li>
              <li>Installation & commissioning</li>
              <li>Training, tournaments & championships</li>
              <li>Inter-school / inter-college competitions</li>
            </ul>
          </div>
          <div className="border border-mist p-6">
            <h2 className="font-display text-2xl font-bold text-navy">FPV Racing</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>FPV racing drones</li>
              <li>Racing track setup</li>
              <li>FPV pilot training</li>
              <li>Racing competitions</li>
            </ul>
          </div>
          <div className="border border-mist p-6">
            <h2 className="font-display text-2xl font-bold text-navy">Events & experiential</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>Corporate engagement programmes</li>
              <li>School and college events</li>
              <li>Technology festivals & summer camps</li>
              <li>Recreational flying</li>
              <li>Turnkey drone sports solutions</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-mist/40 py-16">
        <div className="container-ds">
          <SectionHeading eyebrow="Featured products" title="Equip your arena or team" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {soccerProducts.map((product) => (
              <Link key={product.id} to={`/shop/${product.slug}`} className="overflow-hidden bg-white">
                <VisualPanel label={product.name} tone={product.imageTone} className="rounded-none min-h-36" />
                <div className="p-4">
                  <h3 className="font-display font-bold text-navy">{product.name}</h3>
                  <p className="mt-1 text-sm text-electric">{product.priceLabel}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-ds max-w-3xl">
          <EnquiryForm
            defaultCategory="Drone Soccer Arena"
            title="Sports / arena / event enquiry"
            submitLabel="Book an event"
          />
        </div>
      </section>
    </>
  )
}
