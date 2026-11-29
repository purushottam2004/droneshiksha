import type { ReactNode } from 'react'
import { PageHero } from '../../components/ui'
import { site } from '../../data/site'

function LegalShell({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <>
      <PageHero title={title} description={`Customer information for ${site.name}. Final legal text should be reviewed by counsel before production launch.`} />
      <section className="py-16">
        <div className="container-ds prose-ds max-w-3xl space-y-5 text-sm leading-relaxed text-muted">
          {children}
        </div>
      </section>
    </>
  )
}

export function PrivacyPage() {
  return (
    <LegalShell title="Privacy Policy">
      <p>
        {site.name} collects personal information submitted through enquiry forms, checkout and
        communications channels to respond to business requests, process orders and improve services.
      </p>
      <p>
        We do not sell personal data. Access is limited to authorised personnel and service providers
        required to operate the website, payments and fulfilment. Contact details currently marked
        “to be provided” will be published for privacy requests once confirmed.
      </p>
      <p>
        By submitting forms you consent to be contacted regarding your enquiry. You may request
        correction or deletion of stored enquiry records held in operational systems once those systems
        are connected.
      </p>
    </LegalShell>
  )
}

export function TermsPage() {
  return (
    <LegalShell title="Terms & Conditions">
      <p>
        Use of this website constitutes acceptance of these terms. Content is provided for business
        information; quotations, proposals and order confirmations govern commercial engagements.
      </p>
      <p>
        Product specifications, course schedules, fees and capabilities may change. Custom manufacturing,
        AI features and institutional projects are subject to feasibility assessment and written agreement.
      </p>
      <p>
        Unauthorised reproduction of site content, branding or downloadable materials is prohibited.
      </p>
    </LegalShell>
  )
}

export function ShippingPage() {
  return (
    <LegalShell title="Shipping & Delivery Policy">
      <p>
        Fulfilment timelines depend on product type. Accessories and standardised sports goods ship after
        payment confirmation. Large items such as drone soccer arenas require installation planning and
        may involve freight arrangements agreed at quotation stage.
      </p>
      <p>
        Shipping charges, carriers and delivery windows will be confirmed on the order or quotation.
        Pan-India delivery is intended; remote locations may need extended lead times.
      </p>
    </LegalShell>
  )
}

export function CancellationPage() {
  return (
    <LegalShell title="Cancellation & Refund Policy">
      <p>
        Standard catalogue orders may be cancelled before dispatch subject to written confirmation.
        Custom manufacturing, arena fabrication and institutional projects follow cancellation terms in
        the accepted quotation or proposal.
      </p>
      <p>
        Refunds for prepaid online orders, where applicable, are processed to the original payment method
        after inspection or cancellation approval. Training fee refunds (when online fee collection is
        enabled) will follow the batch-specific policy published at enrolment.
      </p>
    </LegalShell>
  )
}

export function WarrantyPage() {
  return (
    <LegalShell title="Product Warranty Policy">
      <p>
        Warranties cover manufacturing defects under normal use for the period stated on the product
        invoice or datasheet. Consumables, crash damage, misuse, unauthorised modification and wear parts
        are typically excluded unless otherwise agreed in writing.
      </p>
      <p>
        Warranty claims require proof of purchase and product serial / batch identification where
        applicable. Support contact channels will be listed on the Contact page once official details are
        confirmed.
      </p>
    </LegalShell>
  )
}
