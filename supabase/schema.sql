-- Customer enquiries table + quotations PDF storage bucket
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

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('quotations', 'quotations', true, 5242880, array['application/pdf'])
on conflict (id) do update
  set public = true,
      file_size_limit = 5242880,
      allowed_mime_types = array['application/pdf'];

create policy "Public read access for quotations"
  on storage.objects
  for select
  to anon
  using (bucket_id = 'quotations');

create policy "Allow anonymous quotation uploads"
  on storage.objects
  for insert
  to anon
  with check (bucket_id = 'quotations');

create policy "Allow anonymous quotation updates"
  on storage.objects
  for update
  to anon
  using (bucket_id = 'quotations')
  with check (bucket_id = 'quotations');
