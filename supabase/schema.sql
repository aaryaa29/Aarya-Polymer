-- Run this SQL in your Supabase SQL Editor to create the customer enquiries table
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  type text not null,
  name text not null,
  phone text not null,
  email text not null,
  details text not null,
  subtotal numeric(12, 2),
  gst_amount numeric(12, 2),
  total_amount numeric(12, 2)
);

alter table public.enquiries enable row level security;

-- Allow website visitors to submit enquiries/orders
create policy "Allow anonymous inserts"
  on public.enquiries
  for insert
  to anon
  with check (true);
