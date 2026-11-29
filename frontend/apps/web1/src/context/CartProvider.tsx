import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { products } from '../data/products'
import { CartContext, type CartItem, type CartLine } from './cartContext'

const STORAGE_KEY = 'droneshiksha.cart'
const productsById = new Map(products.map((p) => [p.id, p]))

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as CartItem[]) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const value = useMemo(() => {
    const lines = items
      .map((item) => {
        const product = productsById.get(item.productId)
        if (!product || product.price == null) return null
        return {
          product,
          quantity: item.quantity,
          lineTotal: product.price * item.quantity,
        }
      })
      .filter((line): line is CartLine => line != null)

    return {
      items,
      count: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal: lines.reduce((sum, line) => sum + line.lineTotal, 0),
      lines,
      addItem: (productId: string, quantity = 1) => {
        const product = productsById.get(productId)
        if (!product || product.price == null) return
        setItems((prev) => {
          const existing = prev.find((p) => p.productId === productId)
          if (existing) {
            return prev.map((p) =>
              p.productId === productId
                ? { ...p, quantity: p.quantity + quantity }
                : p,
            )
          }
          return [...prev, { productId, quantity }]
        })
      },
      setQuantity: (productId: string, quantity: number) => {
        setItems((prev) =>
          prev
            .map((p) => (p.productId === productId ? { ...p, quantity } : p))
            .filter((p) => p.quantity > 0),
        )
      },
      removeItem: (productId: string) => {
        setItems((prev) => prev.filter((p) => p.productId !== productId))
      },
      clear: () => setItems([]),
    }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
