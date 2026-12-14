-- Aarya Polymer Supabase schema: products & enquiries tables

create table if not exists public.products (
  id integer primary key,
  name text not null,
  description text not null,
  price_100ml numeric(10, 2),
  price_500ml numeric(10, 2),
  old_price numeric(10, 2),
  new_price numeric(10, 2),
  variants jsonb,
  details jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

grant select on table public.products to anon, authenticated;

alter table public.products enable row level security;

create policy "Public read access for products"
  on public.products
  for select
  to anon, authenticated
  using (is_active = true);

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
  total_amount numeric(12, 2),
  quotation_no text,
  quotation_url text
);

create index if not exists enquiries_created_at_idx
  on public.enquiries (created_at desc);

grant usage on schema public to anon;
revoke select, update, delete on table public.enquiries from anon, authenticated;
grant insert on table public.enquiries to anon;

alter table public.enquiries enable row level security;

create policy "Allow anonymous enquiry inserts"
  on public.enquiries
  for insert
  to anon
  with check (true);
