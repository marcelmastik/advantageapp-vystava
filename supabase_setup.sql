-- =========================================================================
--  Supabase — tabulka poptávek prezentací (Kiosek OTEC)
--  Spusťte v Supabase → SQL Editor → New query → Run
-- =========================================================================

-- 1) Tabulka
create table if not exists public.presentation_requests (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),

  -- kdo poptává
  email         text not null,
  jmeno         text,
  telefon       text,
  ico           text,
  gdpr_souhlas  boolean not null default false,

  -- KTEROU prezentaci chce (produkt, na kterém uživatel byl)
  product_id    text not null,   -- např. 'cf-series'
  product_name  text not null,   -- např. 'CF Series'
  model         text             -- nepovinně konkrétní model, např. 'CF 2×18'
);

-- Kdyby tabulka už existovala z dřívějška, přidá chybějící sloupec:
alter table public.presentation_requests
  add column if not exists model text;

-- 2) Zapnout Row Level Security
alter table public.presentation_requests enable row level security;

-- 3) Politika: povolit VKLÁDÁNÍ komukoli (anonymní kiosek)
--    Čtení/úpravy/mazání zůstávají zakázané — data uvidíte jen
--    v Supabase dashboardu (nebo přes service_role klíč).
drop policy if exists "anon insert presentation_requests" on public.presentation_requests;
create policy "anon insert presentation_requests"
  on public.presentation_requests
  for insert
  to anon
  with check (true);

-- 4) (volitelné) rychlejší filtrování podle produktu
create index if not exists presentation_requests_product_id_idx
  on public.presentation_requests (product_id);
