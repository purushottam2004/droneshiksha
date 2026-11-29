import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useCart } from '../context/useCart'
import { Button, PageHero } from '../components/ui'
import { formatInr } from '../data/products'
import { saveOrder } from '../lib/storage'

const fieldClass =
  'w-full rounded-md border border-mist bg-white px-3 py-2.5 text-sm text-ink outline-none ring-electric/30 focus:ring-2'

export function CheckoutPage() {
  const { lines, subtotal, clear } = useCart()
  const navigate = useNavigate()
  const [processing, setProcessing] = useState(false)

  if (lines.length === 0) return <Navigate to="/cart" replace />

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setProcessing(true)
    const form = new FormData(event.currentTarget)

    // Demo payment: confirm after a short delay to simulate gateway UX
    window.setTimeout(() => {
      const order = saveOrder({
        customerName: String(form.get('customerName') ?? ''),
        email: String(form.get('email') ?? ''),
        mobile: String(form.get('mobile') ?? ''),
        address: String(form.get('address') ?? ''),
        city: String(form.get('city') ?? ''),
        state: String(form.get('state') ?? ''),
        pincode: String(form.get('pincode') ?? ''),
        items: lines.map((line) => ({
          productId: line.product.id,
          name: line.product.name,
          quantity: line.quantity,
          unitPrice: line.product.price!,
        })),
        total: subtotal,
      })
      clear()
      navigate(`/order-confirmation/${order.id}`, { replace: true })
    }, 700)
  }

  return (
    <>
      <PageHero
        title="Checkout"
        description="Complete your details to place the order. Payment gateway integration is demo-mode until live merchant credentials are configured."
      />
      <section className="py-16">
        <div className="container-ds grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <form onSubmit={onSubmit} className="space-y-4 border border-mist p-6">
            <h2 className="font-display text-xl font-bold text-navy">Shipping & contact</h2>
            <label className="block text-sm">
              <span className="mb-1.5 block font-medium">Full name *</span>
              <input className={fieldClass} name="customerName" required />
            </label>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-1.5 block font-medium">Email *</span>
                <input className={fieldClass} name="email" type="email" required />
              </label>
              <label className="block text-sm">
                <span className="mb-1.5 block font-medium">Mobile *</span>
                <input className={fieldClass} name="mobile" required />
              </label>
            </div>
            <label className="block text-sm">
              <span className="mb-1.5 block font-medium">Address *</span>
              <textarea className={`${fieldClass} min-h-24`} name="address" required />
            </label>
            <div className="grid gap-4 md:grid-cols-3">
              <label className="block text-sm">
                <span className="mb-1.5 block font-medium">City *</span>
                <input className={fieldClass} name="city" required />
              </label>
              <label className="block text-sm">
                <span className="mb-1.5 block font-medium">State *</span>
                <input className={fieldClass} name="state" required />
              </label>
              <label className="block text-sm">
                <span className="mb-1.5 block font-medium">PIN code *</span>
                <input className={fieldClass} name="pincode" required />
              </label>
            </div>
            <div className="rounded-md bg-mist/60 p-4 text-sm text-muted">
              <p className="font-semibold text-navy">Online payment (demo)</p>
              <p className="mt-1">
                Clicking pay will simulate a successful payment and create an order confirmation. Replace with Razorpay / preferred gateway when merchant keys are available.
              </p>
            </div>
            <Button type="submit" disabled={processing} className="w-full sm:w-auto">
              {processing ? 'Processing…' : `Pay ${formatInr(subtotal)} (demo)`}
            </Button>
          </form>

          <aside className="h-fit border border-mist p-6">
            <h2 className="font-display text-xl font-bold text-navy">Your items</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {lines.map((line) => (
                <li key={line.product.id} className="flex justify-between gap-3">
                  <span className="text-muted">
                    {line.product.name} × {line.quantity}
                  </span>
                  <span className="font-medium">{formatInr(line.lineTotal)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 flex justify-between border-t border-mist pt-4 font-semibold">
              <span>Total</span>
              <span>{formatInr(subtotal)}</span>
            </p>
          </aside>
        </div>
      </section>
    </>
  )
}
