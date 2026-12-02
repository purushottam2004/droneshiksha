--IDEMPOTENT
-- Website enquiry submissions (persisted for admin review).

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  public_id text not null,
  created_at timestamptz not null default now(),
  full_name text not null,
  mobile text not null,
  email text not null,
  organisation text not null,
  designation text,
  city text not null,
  state text not null,
  category text not null,
  offering text not null default '',
  requirements text not null,
  consent boolean not null,
  source_path text not null
);

create unique index if not exists enquiries_public_id_key
  on public.enquiries (public_id);

create index if not exists enquiries_created_at_idx
  on public.enquiries (created_at desc);

alter table public.enquiries enable row level security;

-- Authenticated admins may read enquiries from the client if needed.
-- Inserts / updates go through the FastAPI backend (service role bypasses RLS).
drop policy if exists "Authenticated users can read enquiries" on public.enquiries;
create policy "Authenticated users can read enquiries"
  on public.enquiries
  for select
  to authenticated
  using (true);
