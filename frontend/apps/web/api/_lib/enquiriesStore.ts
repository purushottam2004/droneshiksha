import { get, list, put } from '@vercel/blob'
import type { EnquiryCreateBody, EnquiryRecord } from './types'

const PREFIX = 'enquiries/'

function asTrimmedString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value.trim() : fallback
}

function newPublicId(): string {
  return `ENQ-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
}

export function normalizeEnquiryCreate(body: EnquiryCreateBody): EnquiryRecord {
  const consent = body.consent === true
  if (!consent) {
    throw new Error('Consent is required to submit an enquiry')
  }

  const email = asTrimmedString(body.email).toLowerCase()
  if (!email.includes('@') || !email.split('@')[1]?.includes('.')) {
    throw new Error('Invalid email address')
  }

  const required = {
    full_name: asTrimmedString(body.full_name),
    mobile: asTrimmedString(body.mobile),
    organisation: asTrimmedString(body.organisation),
    city: asTrimmedString(body.city),
    state: asTrimmedString(body.state),
    category: asTrimmedString(body.category),
    requirements: asTrimmedString(body.requirements),
  }

  for (const [key, value] of Object.entries(required)) {
    if (!value) throw new Error(`Missing required field: ${key}`)
  }

  const publicId = newPublicId()
  const createdAt = new Date().toISOString()

  return {
    id: publicId,
    public_id: publicId,
    created_at: createdAt,
    full_name: required.full_name,
    mobile: required.mobile,
    email,
    organisation: required.organisation,
    designation: asTrimmedString(body.designation) || null,
    city: required.city,
    state: required.state,
    category: required.category,
    offering: asTrimmedString(body.offering),
    requirements: required.requirements,
    consent: true,
    source_path: asTrimmedString(body.source_path, '/') || '/',
  }
}

export async function saveEnquiry(record: EnquiryRecord): Promise<EnquiryRecord> {
  await put(`${PREFIX}${record.public_id}.json`, JSON.stringify(record), {
    access: 'private',
    contentType: 'application/json',
    addRandomSuffix: false,
    allowOverwrite: false,
  })
  return record
}

async function readEnquiryBlob(pathname: string): Promise<EnquiryRecord | null> {
  const result = await get(pathname, { access: 'private' })
  if (!result || result.statusCode !== 200) return null
  const text = await new Response(result.stream).text()
  return JSON.parse(text) as EnquiryRecord
}

export async function listEnquiries(): Promise<EnquiryRecord[]> {
  const rows: EnquiryRecord[] = []
  let cursor: string | undefined

  do {
    const page = await list({
      prefix: PREFIX,
      cursor,
      limit: 100,
    })
    for (const blob of page.blobs) {
      if (!blob.pathname.endsWith('.json')) continue
      const row = await readEnquiryBlob(blob.pathname)
      if (row) rows.push(row)
    }
    cursor = page.hasMore ? page.cursor : undefined
  } while (cursor)

  rows.sort((a, b) => b.created_at.localeCompare(a.created_at))
  return rows
}
