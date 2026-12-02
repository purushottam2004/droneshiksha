import { Navigate, useParams } from 'react-router-dom'
import { EnquiryForm } from '../components/EnquiryForm'
import { ButtonLink, PageHero } from '../components/ui'
import { getInstitutional } from '../data/institutional'

export function InstitutionalDetailPage() {
  const { slug } = useParams()
  const solution = slug ? getInstitutional(slug) : undefined
  if (!solution) return <Navigate to="/solutions/institutional" replace />

  return (
    <>
      <PageHero
        title={solution.title}
        description={solution.summary}
        actions={<ButtonLink to="/quote">Request a Proposal</ButtonLink>}
      />
      <section className="py-16">
        <div className="container-ds grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-8">
            <Block title="Solution overview" items={[solution.overview]} />
            <Block title="Target institutions" items={solution.targets} />
            <Block title="Proposed infrastructure" items={solution.infrastructure} />
            <Block title="Training and academic offerings" items={solution.offerings} />
            <Block title="Benefits to students and institutions" items={solution.benefits} />
          </div>
          <EnquiryForm
            defaultCategory="Centre of Excellence & Drone Lab Setup"
            defaultOffering={solution.title}
            title="Request a proposal"
            submitLabel="Request a Proposal"
          />
        </div>
      </section>
    </>
  )
}

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-navy">{title}</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
