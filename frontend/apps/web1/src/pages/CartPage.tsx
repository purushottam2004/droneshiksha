import { Link } from 'react-router-dom'
import { useCart } from '../context/useCart'
import { Button, ButtonLink, PageHero } from '../components/ui'
import { formatInr } from '../data/products'

export function CartPage() {
  const { lines, subtotal, setQuantity, removeItem } = useCart()

  return (
    <>
      <PageHero title="Shopping cart" description="Review quantities before checkout. Online payments currently run in demo confirmation mode until a live gateway is connected." />
      <section className="py-16">
        <div className="container-ds">
          {lines.length === 0 ? (
            <div className="rounded-xl border border-mist p-8 text-center">
              <p className="text-muted">Your cart is empty.</p>
              <ButtonLink to="/shop" className="mt-5">
                Browse products
              </ButtonLink>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
              <div className="space-y-4">
                {lines.map((line) => (
                  <div key={line.product.id} className="flex flex-col gap-4 border border-mist p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <Link to={`/shop/${line.product.slug}`} className="font-display text-lg font-bold text-navy hover:text-electric">
                        {line.product.name}
                      </Link>
                      <p className="mt-1 text-sm text-muted">{formatInr(line.product.price!)} each</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <input
                        type="number"
                        min={1}
                        value={line.quantity}
                        onChange={(e) => setQuantity(line.product.id, Math.max(1, Number(e.target.value) || 1))}
                        className="w-20 rounded-md border border-mist px-2 py-1.5 text-sm"
                        aria-label={`Quantity for ${line.product.name}`}
                      />
                      <p className="w-24 text-right text-sm font-semibold">{formatInr(line.lineTotal)}</p>
                      <Button type="button" variant="secondary" className="!border-mist !px-3 !py-1.5 !text-xs !text-navy" onClick={() => removeItem(line.product.id)}>
                        Remove
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <aside className="h-fit border border-mist p-6">
                <h2 className="font-display text-xl font-bold text-navy">Order summary</h2>
                <p className="mt-4 flex justify-between text-sm">
                  <span className="text-muted">Subtotal</span>
                  <span className="font-semibold">{formatInr(subtotal)}</span>
                </p>
                <p className="mt-2 text-xs text-muted">Shipping calculated at fulfilment per shipping policy.</p>
                <ButtonLink to="/checkout" className="mt-6 w-full">
                  Proceed to checkout
                </ButtonLink>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
