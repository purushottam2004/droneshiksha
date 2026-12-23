import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { EnquiryForm } from '../components/EnquiryForm'
import { useCart } from '../context/useCart'
import { Button, ButtonLink, PageHero, VisualPanel } from '../components/ui'
import { getProduct } from '../data/products'

export function ProductDetailPage() {
  const { slug } = useParams()
  const product = slug ? getProduct(slug) : undefined
  const { addItem } = useCart()
  const navigate = useNavigate()
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  if (!product) {
    if (slug === 'standard-drone-soccer-arena') return <Navigate to="/solutions/sports" replace />
    return <Navigate to="/shop" replace />
  }

  const canBuy = product.purchaseMethod === 'buy' || product.purchaseMethod === 'buy-or-quote'
  const showQuote =
    product.purchaseMethod === 'quote' ||
    product.purchaseMethod === 'proposal' ||
    product.purchaseMethod === 'buy-or-quote'

  return (
    <>
      <PageHero title={product.name} description={product.summary} />
      <section className="py-16">
        <div className="container-ds grid gap-10 lg:grid-cols-2">
          <VisualPanel
            label={product.name}
            tone={product.imageTone}
            imageSrc={product.image}
            hideCaption={Boolean(product.image)}
            className={product.image ? 'aspect-square min-h-0' : 'min-h-80'}
          />
          <div>
            <p className="text-xs font-semibold tracking-wide text-electric uppercase">{product.category}</p>
            <p className="mt-3 font-display text-3xl font-bold text-navy">{product.priceLabel}</p>
            <p className="mt-4 leading-relaxed text-muted">{product.overview}</p>

            {canBuy && product.price != null ? (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <label className="text-sm font-medium text-navy">
                  Qty
                  <input
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                    className="ml-2 w-20 rounded-md border border-mist px-2 py-1.5"
                  />
                </label>
                <Button
                  type="button"
                  onClick={() => {
                    addItem(product.id, quantity)
                    setAdded(true)
                  }}
                >
                  Buy now / Add to cart
                </Button>
                {added ? (
                  <Button type="button" variant="secondary" className="!border-electric/30 !text-electric" onClick={() => navigate('/cart')}>
                    Go to cart
                  </Button>
                ) : null}
              </div>
            ) : null}

            {showQuote ? (
              <div className="mt-4 flex flex-wrap gap-3">
                <ButtonLink to="/quote">
                  {product.purchaseMethod === 'proposal' ? 'Request a Proposal' : 'Request a Quote'}
                </ButtonLink>
                <ButtonLink to="/contact" variant="secondary" className="!border-electric/30 !text-electric">
                  Bulk enquiry
                </ButtonLink>
              </div>
            ) : null}

            <ButtonLink to="/downloads" variant="secondary" className="mt-4 !border-mist !text-navy">
              Download datasheet
            </ButtonLink>
          </div>
        </div>

        <div className="container-ds mt-14 grid gap-10 lg:grid-cols-2">
          <InfoList title="Key features" items={product.features} />
          <InfoList
            title="Technical specifications"
            items={product.specifications.map((s) => `${s.label}: ${s.value}`)}
          />
          <InfoList title="Applications" items={product.applications} />
          <InfoList title="Available configurations" items={product.configurations} />
        </div>

        {showQuote ? (
          <div className="container-ds mt-14 max-w-3xl">
            <EnquiryForm
              defaultCategory={
                product.category.includes('Soccer') || product.category.includes('Arena')
                  ? 'Drone Soccer Product Purchase'
                  : 'Our Product Offerings'
              }
              defaultOffering={product.name}
              title={`Enquiry — ${product.name}`}
              submitLabel={product.purchaseMethod === 'proposal' ? 'Request a Proposal' : 'Request a Quote'}
            />
          </div>
        ) : null}
      </section>
    </>
  )
}

function InfoList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="font-display text-xl font-bold text-navy">{title}</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
