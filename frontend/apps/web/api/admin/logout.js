import { clearAdminSessionCookie } from '../_lib/adminAuth.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ detail: 'Method not allowed' })
  }

  res.setHeader('Set-Cookie', clearAdminSessionCookie())
  return res.status(200).json({ ok: true })
}
