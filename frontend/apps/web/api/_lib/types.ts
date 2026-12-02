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

export type EnquiryCreateBody = {
  full_name?: unknown
  mobile?: unknown
  email?: unknown
  organisation?: unknown
  designation?: unknown
  city?: unknown
  state?: unknown
  category?: unknown
  offering?: unknown
  requirements?: unknown
  consent?: unknown
  source_path?: unknown
}
