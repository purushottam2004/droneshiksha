import type { VercelRequest, VercelResponse } from '@vercel/node'
import { clearAdminSessionCookie } from '../_lib/adminAuth'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ detail: 'Method not allowed' })
  }

  res.setHeader('Set-Cookie', clearAdminSessionCookie())
  return res.status(200).json({ ok: true })
}
