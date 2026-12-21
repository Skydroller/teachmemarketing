-- Single sellable course + guest checkout fields on purchases

insert into public.courses (id, name, description, price_inr, duration_label, is_active)
values (
  'ultimate-digital-marketing',
  'The Ultimate Digital Marketing Course 2027',
  'Master Google Ads, Meta Ads & Website Development through practical, expert-led training.',
  999,
  '30 Days',
  true
)
on conflict (id) do update set
  name = excluded.name,
  description = excluded.description,
  price_inr = excluded.price_inr,
  duration_label = excluded.duration_label,
  is_active = true;

-- Keep legacy catalog rows but mark inactive (existing enrollments still work)
update public.courses
set is_active = false
where id in ('google-ads', 'meta-ads', 'ai-websites');

alter table public.purchases
  alter column user_id drop not null;

alter table public.purchases
  add column if not exists customer_name text,
  add column if not exists customer_email text,
  add column if not exists customer_mobile text;

create index if not exists purchases_customer_email_idx
  on public.purchases (customer_email);

create index if not exists purchases_status_idx
  on public.purchases (status);
