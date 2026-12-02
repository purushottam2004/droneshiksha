export type EnquiryPayload = {
  full_name: string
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
  source_path: string
}

export type EnquiryRecord = {
  id: string
  public_id: string
  created_at: string
  full_name: string
  mobile: string
  email: string
  organisation: string
  designation: string | null
  city: string
  state: string
  category: string
  offering: string
  requirements: string
  consent: boolean
  source_path: string
}

async function parseError(response: Response): Promise<string> {
  const detail = await response.text().catch(() => response.statusText)
  try {
    const json = JSON.parse(detail) as { detail?: unknown }
    if (typeof json.detail === 'string') return json.detail
  } catch {
    // keep raw text
  }
  return detail || `Request failed (${response.status})`
}

async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers)
  if (!headers.has('Content-Type') && init.body) {
    headers.set('Content-Type', 'application/json')
  }

  const response = await fetch(path, {
    ...init,
    headers,
    credentials: 'same-origin',
  })

  if (!response.ok) {
    throw new Error(await parseError(response))
  }

  if (response.status === 204) {
    return undefined as T
  }

  return (await response.json()) as T
}

export function createEnquiry(payload: EnquiryPayload): Promise<EnquiryRecord> {
  return apiFetch<EnquiryRecord>('/api/enquiries', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function listEnquiries(): Promise<EnquiryRecord[]> {
  return apiFetch<EnquiryRecord[]>('/api/enquiries')
}

export function adminLogin(password: string): Promise<{ ok: boolean }> {
  return apiFetch<{ ok: boolean }>('/api/admin/login', {
    method: 'POST',
    body: JSON.stringify({ password }),
  })
}

export function adminLogout(): Promise<{ ok: boolean }> {
  return apiFetch<{ ok: boolean }>('/api/admin/logout', { method: 'POST' })
}

export async function adminMe(): Promise<boolean> {
  try {
    const result = await apiFetch<{ authenticated: boolean }>('/api/admin/me')
    return result.authenticated === true
  } catch {
    return false
  }
}
