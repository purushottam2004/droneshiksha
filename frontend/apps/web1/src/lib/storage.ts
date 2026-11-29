export type EnquiryRecord = {
  id: string
  createdAt: string
  fullName: string
  mobile: string
  email: string
  organisation: string
  designation?: string
  city: string
  state: string
  category: string
  offering: string
  requirements: string
  consent: boolean
  sourcePath: string
}

export type OrderRecord = {
  id: string
  createdAt: string
  customerName: string
  email: string
  mobile: string
  address: string
  city: string
  state: string
  pincode: string
  items: { productId: string; name: string; quantity: number; unitPrice: number }[]
  total: number
  paymentStatus: 'demo-confirmed'
}

const ENQUIRIES_KEY = 'droneshiksha.enquiries'
const ORDERS_KEY = 'droneshiksha.orders'

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function writeJson(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function saveEnquiry(enquiry: Omit<EnquiryRecord, 'id' | 'createdAt'>) {
  const record: EnquiryRecord = {
    ...enquiry,
    id: `ENQ-${Date.now()}`,
    createdAt: new Date().toISOString(),
  }
  const existing = readJson<EnquiryRecord[]>(ENQUIRIES_KEY, [])
  writeJson(ENQUIRIES_KEY, [record, ...existing])
  return record
}

export function saveOrder(order: Omit<OrderRecord, 'id' | 'createdAt' | 'paymentStatus'>) {
  const record: OrderRecord = {
    ...order,
    id: `ORD-${Date.now()}`,
    createdAt: new Date().toISOString(),
    paymentStatus: 'demo-confirmed',
  }
  const existing = readJson<OrderRecord[]>(ORDERS_KEY, [])
  writeJson(ORDERS_KEY, [record, ...existing])
  return record
}
