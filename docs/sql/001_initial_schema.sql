create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select coalesce(auth.jwt() ->> 'app_role', '') = 'admin';
$$;

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  short_description text not null,
  long_description text not null,
  start_at timestamptz not null,
  end_at timestamptz not null,
  location text not null,
  max_participants integer not null check (max_participants > 0),
  current_participants integer not null default 0 check (current_participants >= 0 and current_participants <= max_participants),
  price_total numeric(10,2) not null check (price_total >= 0),
  deposit_amount numeric(10,2) not null default 0 check (deposit_amount >= 0 and deposit_amount <= price_total),
  booking_opens_at timestamptz not null,
  booking_closes_at timestamptz not null,
  status text not null default 'draft' check (status in ('draft', 'scheduled', 'sold_out', 'cancelled')),
  hero_image_url text,
  related_tour_slug text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (end_at > start_at),
  check (booking_closes_at >= booking_opens_at)
);

create table if not exists public.accommodation_units (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null,
  capacity integer not null check (capacity > 0),
  pricing_info text not null,
  booking_type text not null default 'request' check (booking_type in ('request', 'direct')),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  booking_type text not null check (booking_type in ('event', 'accommodation_request', 'tour_request')),
  event_id uuid references public.events(id) on delete set null,
  accommodation_unit_id uuid references public.accommodation_units(id) on delete set null,
  customer_name text not null,
  customer_email text not null,
  customer_phone text,
  participants_count integer not null check (participants_count > 0),
  date_from date,
  date_to date,
  amount_total numeric(10,2) check (amount_total is null or amount_total >= 0),
  deposit_amount numeric(10,2) check (deposit_amount is null or deposit_amount >= 0),
  payment_status text not null default 'unpaid' check (payment_status in ('unpaid', 'deposit_pending', 'partially_paid', 'paid', 'refunded')),
  booking_status text not null default 'request_received' check (booking_status in ('request_received', 'pending_review', 'confirmed', 'waitlist', 'cancelled')),
  notes text,
  privacy_accepted boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check ((date_from is null and date_to is null) or (date_from is not null and date_to is not null and date_to > date_from)),
  check ((event_id is not null) or (accommodation_unit_id is not null) or (booking_type = 'tour_request'))
);

create table if not exists public.availability_rules (
  id uuid primary key default gen_random_uuid(),
  accommodation_unit_id uuid not null references public.accommodation_units(id) on delete cascade,
  blocked_from date not null,
  blocked_to date not null,
  rule_type text not null check (rule_type in ('blocked', 'maintenance', 'reserved')),
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (blocked_to >= blocked_from)
);

create table if not exists public.contact_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  request_type text not null,
  created_at timestamptz not null default now()
);

create index if not exists events_status_start_idx on public.events (status, start_at);
create index if not exists events_related_tour_slug_idx on public.events (related_tour_slug);
create index if not exists bookings_event_status_idx on public.bookings (event_id, booking_status);
create index if not exists bookings_accommodation_dates_idx on public.bookings (accommodation_unit_id, date_from, date_to);
create index if not exists bookings_customer_email_idx on public.bookings (customer_email);
create index if not exists availability_rules_unit_range_idx on public.availability_rules (accommodation_unit_id, blocked_from, blocked_to);

drop trigger if exists set_events_updated_at on public.events;
create trigger set_events_updated_at
before update on public.events
for each row execute function public.set_updated_at();

drop trigger if exists set_accommodation_units_updated_at on public.accommodation_units;
create trigger set_accommodation_units_updated_at
before update on public.accommodation_units
for each row execute function public.set_updated_at();

drop trigger if exists set_bookings_updated_at on public.bookings;
create trigger set_bookings_updated_at
before update on public.bookings
for each row execute function public.set_updated_at();

drop trigger if exists set_availability_rules_updated_at on public.availability_rules;
create trigger set_availability_rules_updated_at
before update on public.availability_rules
for each row execute function public.set_updated_at();

alter table public.events enable row level security;
alter table public.accommodation_units enable row level security;
alter table public.bookings enable row level security;
alter table public.availability_rules enable row level security;
alter table public.contact_requests enable row level security;

drop policy if exists "Public can read scheduled events" on public.events;
create policy "Public can read scheduled events"
on public.events
for select
to anon, authenticated
using (status = 'scheduled');

drop policy if exists "Admins manage events" on public.events;
create policy "Admins manage events"
on public.events
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "Public can read active accommodation units" on public.accommodation_units;
create policy "Public can read active accommodation units"
on public.accommodation_units
for select
to anon, authenticated
using (active = true);

drop policy if exists "Admins manage accommodation units" on public.accommodation_units;
create policy "Admins manage accommodation units"
on public.accommodation_units
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "Public can read availability rules for active units" on public.availability_rules;
create policy "Public can read availability rules for active units"
on public.availability_rules
for select
to anon, authenticated
using (
  exists (
    select 1
    from public.accommodation_units u
    where u.id = availability_rules.accommodation_unit_id
      and u.active = true
  )
);

drop policy if exists "Admins manage availability rules" on public.availability_rules;
create policy "Admins manage availability rules"
on public.availability_rules
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "Admins manage bookings" on public.bookings;
create policy "Admins manage bookings"
on public.bookings
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "Admins manage contact requests" on public.contact_requests;
create policy "Admins manage contact requests"
on public.contact_requests
for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

comment on table public.bookings is 'Keine anon-Insert-Policy: öffentliche Formulare schreiben bevorzugt über serverseitige Astro-Endpunkte mit Service Role.';
comment on table public.contact_requests is 'Keine anon-Insert-Policy: Schreibzugriffe laufen bevorzugt über serverseitige Astro-Endpunkte.';
