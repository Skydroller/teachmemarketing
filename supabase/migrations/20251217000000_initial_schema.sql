-- Teach Me Marketing — student auth, enrollments, payments foundation
-- Access policy: purchased courses remain available for 1 year.

create extension if not exists "pgcrypto";

-- Profiles (1:1 with auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  mobile text,
  role text not null default 'student' check (role in ('student', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Catalog of sellable courses (ids match lib/config.ts)
create table if not exists public.courses (
  id text primary key,
  name text not null,
  description text,
  price_inr integer not null,
  duration_label text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.courses enable row level security;

create policy "Anyone can read active courses"
  on public.courses for select
  using (is_active = true);

insert into public.courses (id, name, description, price_inr, duration_label)
values
  (
    'google-ads',
    'Google Ads Masterclass',
    'Learn to create, manage and optimise Google advertising campaigns.',
    4999,
    '30 Days'
  ),
  (
    'meta-ads',
    'Meta Ads Masterclass',
    'Learn Facebook and Instagram advertising and performance optimisation.',
    4999,
    '30 Days'
  ),
  (
    'ai-websites',
    'Website Development Using AI',
    'Build modern responsive websites using AI-powered tools.',
    4999,
    '30 Days'
  )
on conflict (id) do update set
  name = excluded.name,
  description = excluded.description,
  price_inr = excluded.price_inr,
  duration_label = excluded.duration_label;

-- Purchases / Razorpay orders
create table if not exists public.purchases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  course_id text not null references public.courses (id),
  amount_inr integer not null,
  currency text not null default 'INR',
  status text not null default 'created'
    check (status in ('created', 'paid', 'failed', 'refunded')),
  razorpay_order_id text,
  razorpay_payment_id text,
  razorpay_signature text,
  created_at timestamptz not null default now(),
  paid_at timestamptz
);

create index if not exists purchases_user_id_idx on public.purchases (user_id);
create unique index if not exists purchases_razorpay_order_id_uidx
  on public.purchases (razorpay_order_id)
  where razorpay_order_id is not null;

alter table public.purchases enable row level security;

create policy "Users can view own purchases"
  on public.purchases for select
  using (auth.uid() = user_id);

-- Enrollments with 1-year access window
create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  course_id text not null references public.courses (id),
  purchase_id uuid references public.purchases (id) on delete set null,
  access_starts_at timestamptz not null default now(),
  access_ends_at timestamptz not null,
  created_at timestamptz not null default now(),
  unique (user_id, course_id)
);

create index if not exists enrollments_user_id_idx on public.enrollments (user_id);

alter table public.enrollments enable row level security;

create policy "Users can view own enrollments"
  on public.enrollments for select
  using (auth.uid() = user_id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, mobile)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.raw_user_meta_data->>'mobile', '')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Helper: grant 1-year access after successful payment
create or replace function public.grant_course_access(
  p_user_id uuid,
  p_course_id text,
  p_purchase_id uuid default null
)
returns public.enrollments
language plpgsql
security definer
set search_path = public
as $$
declare
  enrollment public.enrollments;
begin
  insert into public.enrollments (user_id, course_id, purchase_id, access_starts_at, access_ends_at)
  values (p_user_id, p_course_id, p_purchase_id, now(), now() + interval '1 year')
  on conflict (user_id, course_id) do update set
    purchase_id = coalesce(excluded.purchase_id, public.enrollments.purchase_id),
    access_starts_at = now(),
    access_ends_at = now() + interval '1 year'
  returning * into enrollment;

  return enrollment;
end;
$$;

grant execute on function public.grant_course_access(uuid, text, uuid) to service_role;
