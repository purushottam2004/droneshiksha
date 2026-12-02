import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ButtonLink, PageHero, SectionHeading, VisualPanel } from '../components/ui'
import { productCategories, products } from '../data/products'

export function ShopPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = category === 'All' || product.category === category
      const q = query.trim().toLowerCase()
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.summary.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q)
      return matchesCategory && matchesQuery
    })
  }, [category, query])

  return (
    <>
      <PageHero
        title="Shop / Products"
        description="Hybrid catalogue: buy online where pricing is fixed, or request quotes and proposals for custom, bulk and institutional requirements."
        actions={<ButtonLink to="/cart">View cart</ButtonLink>}
      />

      <section className="py-16">
        <div className="container-ds">
          <SectionHeading eyebrow="Catalogue" title="Products, kits and platforms" />
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-center">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products"
              className="w-full rounded-md border border-mist px-3 py-2.5 text-sm md:max-w-sm"
              aria-label="Search products"
            />
            <div className="flex flex-wrap gap-2">
              {['All', ...productCategories].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold tracking-wide ${
                    category === item
                      ? 'bg-electric text-white'
                      : 'bg-mist text-navy hover:bg-mist/80'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <Link key={product.id} to={`/shop/${product.slug}`} className="overflow-hidden border border-mist bg-white">
                <VisualPanel
                  label={product.name}
                  tone={product.imageTone}
                  imageSrc={product.image}
                  hideCaption={Boolean(product.image)}
                  className={product.image ? 'aspect-square rounded-none min-h-0' : 'rounded-none'}
                />
                <div className="p-5">
                  <p className="text-xs font-semibold tracking-wide text-electric uppercase">
                    {product.category}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-navy">{product.name}</h3>
                  <p className="mt-2 text-sm text-muted">{product.summary}</p>
                  <p className="mt-4 font-semibold text-navy">{product.priceLabel}</p>
                </div>
              </Link>
            ))}
          </div>
          {filtered.length === 0 ? (
            <p className="mt-8 text-sm text-muted">No products match your search.</p>
          ) : null}
        </div>
      </section>
    </>
  )
}
