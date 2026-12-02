import { requireAdmin } from './_lib/adminAuth.js'
import {
  listEnquiries,
  normalizeEnquiryCreate,
  saveEnquiry,
} from './_lib/enquiriesStore.js'

export default async function handler(req, res) {
  try {
    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body ?? {})
      const record = normalizeEnquiryCreate(body)
      const saved = await saveEnquiry(record)
      return res.status(201).json(saved)
    }

    if (req.method === 'GET') {
      if (!requireAdmin(req, res)) return
      const rows = await listEnquiries()
      return res.status(200).json(rows)
    }

    res.setHeader('Allow', 'GET, POST')
    return res.status(405).json({ detail: 'Method not allowed' })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected error'
    const status =
      message.startsWith('Missing required') ||
      message.startsWith('Invalid email') ||
      message.startsWith('Consent')
        ? 400
        : 500
    return res.status(status).json({ detail: message })
  }
}
