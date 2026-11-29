import { EnquiryForm } from '../components/EnquiryForm'
import { ButtonLink, PageHero } from '../components/ui'
import { site } from '../data/site'

export function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        description="Reach DroneShiksha Technologies by phone, WhatsApp, email, enquiry form or centre visit. Official numbers and addresses will replace placeholders when confirmed."
        actions={
          <>
            <ButtonLink to="/quote">Get a Quote</ButtonLink>
            <a
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              href={`https://wa.me/${site.contact.whatsapp}`}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
          </>
        }
      />
      <section className="py-16">
        <div className="container-ds grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <Info label="Company" value={site.name} />
            <Info label="Proposed head office" value={site.contact.headOffice} />
            <Info label="Service coverage" value="Pan-India" />
            <Info label="Official contact number" value={site.contact.phoneLabel} />
            <Info label="WhatsApp number" value={site.contact.whatsappLabel} />
            <Info label="Official email" value={site.contact.emailLabel} />
            <Info label="Registered office" value={site.contact.registeredOffice} />
            <Info label="Training centre" value={site.contact.trainingCentre} />
            <Info label="Business hours" value={site.contact.hours} />
            <div className="rounded-xl border border-mist bg-mist/40 p-5 text-sm text-muted">
              Google Maps embed will be added once the confirmed office coordinates are provided.
            </div>
            <div className="flex flex-wrap gap-4 text-sm font-semibold text-electric">
              <a href={site.contact.social.linkedin}>LinkedIn</a>
              <a href={site.contact.social.instagram}>Instagram</a>
              <a href={site.contact.social.facebook}>Facebook</a>
              <a href={site.contact.social.youtube}>YouTube</a>
            </div>
          </div>
          <EnquiryForm title="Website enquiry form" submitLabel="Send enquiry" />
        </div>
      </section>
    </>
  )
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-semibold tracking-wide text-muted uppercase">{label}</p>
      <p className="mt-1 font-medium text-navy">{value}</p>
    </div>
  )
}
