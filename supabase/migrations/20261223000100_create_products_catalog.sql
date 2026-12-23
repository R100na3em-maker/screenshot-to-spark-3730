-- LINQO product catalogue foundation.
-- Prices are stored as whole Egyptian piastres? No: whole EGP for simple local retail pricing.
-- Keep price_egp NULL until the business owner confirms each product's price.

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name_en text not null,
  name_ar text,
  category text not null check (category in ('nfc-menu', 'google-review', 'social-media', 'qr-wifi', 'custom-3d')),
  summary_en text not null default '',
  summary_ar text,
  description_en text not null default '',
  description_ar text,
  price_egp integer check (price_egp is null or price_egp >= 0),
  currency text not null default 'EGP' check (currency = 'EGP'),
  photos jsonb not null default '[]'::jsonb,
  features_en jsonb not null default '[]'::jsonb,
  features_ar jsonb not null default '[]'::jsonb,
  customization_en jsonb not null default '[]'::jsonb,
  customization_ar jsonb not null default '[]'::jsonb,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_active_sort_idx
  on public.products (is_active, sort_order);

alter table public.products enable row level security;

drop policy if exists "Public can view active LINQO products" on public.products;
create policy "Public can view active LINQO products"
  on public.products for select
  using (is_active = true);

drop policy if exists "LINQO admins can manage products" on public.products;
create policy "LINQO admins can manage products"
  on public.products for all
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create or replace function public.set_products_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists products_updated_at on public.products;
create trigger products_updated_at
  before update on public.products
  for each row execute function public.set_products_updated_at();
