import { createHmac, timingSafeEqual } from 'node:crypto'

const COOKIE_NAME = 'ds_admin'
const MAX_AGE_SECONDS = 60 * 60 * 12

function sessionSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim()
  if (!secret) {
    throw new Error('ADMIN_SESSION_SECRET is not configured')
  }
  return secret
}

function sign(payload) {
  return createHmac('sha256', sessionSecret()).update(payload).digest('base64url')
}

function safeEqual(a, b) {
  const left = Buffer.from(a)
  const right = Buffer.from(b)
  if (left.length !== right.length) return false
  return timingSafeEqual(left, right)
}

export function adminPasswordConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD?.trim())
}

export function verifyAdminPassword(password) {
  const expected = process.env.ADMIN_PASSWORD?.trim() ?? ''
  if (!expected || !password) return false
  return safeEqual(password, expected)
}

export function createAdminSessionCookie() {
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE_SECONDS
  const payload = `admin:${exp}`
  const value = `${payload}.${sign(payload)}`
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : ''
  return `${COOKIE_NAME}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${MAX_AGE_SECONDS}${secure}`
}

export function clearAdminSessionCookie() {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : ''
  return `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`
}

function readCookie(req, name) {
  const raw = req.headers.cookie
  if (!raw) return null
  for (const part of raw.split(';')) {
    const [key, ...rest] = part.trim().split('=')
    if (key === name) return rest.join('=')
  }
  return null
}

export function isAdminAuthenticated(req) {
  try {
    const token = readCookie(req, COOKIE_NAME)
    if (!token) return false
    const splitAt = token.lastIndexOf('.')
    if (splitAt <= 0) return false
    const payload = token.slice(0, splitAt)
    const signature = token.slice(splitAt + 1)
    if (!safeEqual(signature, sign(payload))) return false
    const [, expRaw] = payload.split(':')
    const exp = Number(expRaw)
    if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) return false
    return true
  } catch {
    return false
  }
}

export function requireAdmin(req, res) {
  if (isAdminAuthenticated(req)) return true
  res.status(401).json({ detail: 'Admin authentication required' })
  return false
}
