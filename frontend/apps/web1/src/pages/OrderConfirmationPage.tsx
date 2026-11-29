import { Link, useParams } from 'react-router-dom'
import { ButtonLink, PageHero } from '../components/ui'
import { formatInr } from '../data/products'
import type { OrderRecord } from '../lib/storage'

function readOrder(id: string): OrderRecord | null {
  try {
    const raw = localStorage.getItem('droneshiksha.orders')
    if (!raw) return null
    const orders = JSON.parse(raw) as OrderRecord[]
    return orders.find((o) => o.id === id) ?? null
  } catch {
    return null
  }
}

export function OrderConfirmationPage() {
  const { orderId } = useParams()
  const order = orderId ? readOrder(orderId) : null

  return (
    <>
      <PageHero
        title="Order confirmation"
        description={
          order
            ? `Thank you. Order ${order.id} is confirmed in demo payment mode.`
            : 'We could not find that order in this browser.'
        }
      />
      <section className="py-16">
        <div className="container-ds max-w-2xl">
          {order ? (
            <div className="border border-mist p-6">
              <p className="text-sm text-muted">
                Placed {new Date(order.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} (IST)
              </p>
              <p className="mt-4 font-display text-2xl font-bold text-navy">{order.customerName}</p>
              <p className="text-sm text-muted">
                {order.email} · {order.mobile}
              </p>
              <p className="mt-2 text-sm text-muted">
                {order.address}, {order.city}, {order.state} {order.pincode}
              </p>
              <ul className="mt-6 space-y-2 border-t border-mist pt-4 text-sm">
                {order.items.map((item) => (
                  <li key={item.productId} className="flex justify-between gap-3">
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span>{formatInr(item.unitPrice * item.quantity)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex justify-between font-semibold">
                <span>Total paid (demo)</span>
                <span>{formatInr(order.total)}</span>
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink to="/shop">Continue shopping</ButtonLink>
                <ButtonLink to="/contact" variant="secondary" className="!border-electric/30 !text-electric">
                  Contact support
                </ButtonLink>
              </div>
            </div>
          ) : (
            <p className="text-muted">
              Order not found.{' '}
              <Link to="/shop" className="text-electric underline">
                Return to shop
              </Link>
            </p>
          )}
        </div>
      </section>
    </>
  )
}
