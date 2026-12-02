import type { VercelRequest, VercelResponse } from '@vercel/node'
import {
  adminPasswordConfigured,
  createAdminSessionCookie,
  verifyAdminPassword,
} from '../_lib/adminAuth'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ detail: 'Method not allowed' })
  }

  if (!adminPasswordConfigured()) {
    return res.status(503).json({
      detail: 'ADMIN_PASSWORD is not configured on this deployment',
    })
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body ?? {})
  const password = typeof body.password === 'string' ? body.password : ''

  if (!verifyAdminPassword(password)) {
    return res.status(401).json({ detail: 'Invalid password' })
  }

  res.setHeader('Set-Cookie', createAdminSessionCookie())
  return res.status(200).json({ ok: true })
}
