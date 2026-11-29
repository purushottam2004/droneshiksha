import { EnquiryForm } from '../components/EnquiryForm'
import { PageHero } from '../components/ui'

export function QuotePage() {
  return (
    <>
      <PageHero
        title="Get a Quote"
        description="Tell us about your training, manufacturing, service, institutional or drone sports requirement. We will follow up with a commercial response."
      />
      <section className="py-16">
        <div className="container-ds max-w-3xl">
          <EnquiryForm title="Quote / requirements form" submitLabel="Get a Quote" />
        </div>
      </section>
    </>
  )
}
