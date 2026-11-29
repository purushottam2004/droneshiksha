import { createContext } from 'react'
import type { Product } from '../data/products'

export type CartItem = {
  productId: string
  quantity: number
}

export type CartLine = {
  product: Product
  quantity: number
  lineTotal: number
}

export type CartContextValue = {
  items: CartItem[]
  count: number
  subtotal: number
  lines: CartLine[]
  addItem: (productId: string, quantity?: number) => void
  setQuantity: (productId: string, quantity: number) => void
  removeItem: (productId: string) => void
  clear: () => void
}

export const CartContext = createContext<CartContextValue | null>(null)
