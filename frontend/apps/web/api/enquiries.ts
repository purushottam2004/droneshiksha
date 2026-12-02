import type { VercelRequest, VercelResponse } from '@vercel/node'
import { requireAdmin } from './_lib/adminAuth'
import { listEnquiries, normalizeEnquiryCreate, saveEnquiry } from './_lib/enquiriesStore'

export default async function handler(req: VercelRequest, res: VercelResponse) {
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
